import { weddingConfig } from '../data/weddingConfig';
import { getSupabaseClient, isSupabaseConfigured, sanitizeText } from './supabase';

export interface StoredGalleryPhoto {
  id: string;
  src: string;
  caption: string;
  alt: string;
  sortOrder: number;
  storagePath?: string;
  source: 'supabase' | 'indexeddb' | 'static';
}

const DB_NAME = 'wedding_gallery_local_v1';
const STORE_NAME = 'photos';
const BUCKET_NAME = 'wedding-gallery';
const LOCAL_ADMIN_FALLBACK = 'jagadish-padmini-2026';

export const ADMIN_CONFIG_EMAIL =
  (import.meta.env.VITE_ADMIN_EMAIL as string | undefined)?.trim() || '';

interface GalleryManifestEntry {
  supabaseId?: string;
  fileName: string;
  caption?: string;
  sortOrder?: number;
}

const STATIC_ASSETS = import.meta.glob<string>(
  '../assets/gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const STATIC_MANIFEST_MODULES = import.meta.glob<GalleryManifestEntry[]>(
  '../assets/gallery/manifest.json',
  { eager: true, import: 'default' }
);

function getStaticGalleryPhotos(cloudIds: Set<string>): StoredGalleryPhoto[] {
  const manifestList = Object.values(STATIC_MANIFEST_MODULES)[0] || [];
  const manifestByFile = new Map<string, GalleryManifestEntry>();
  for (const entry of manifestList) {
    manifestByFile.set(entry.fileName, entry);
  }

  const fromFolder: StoredGalleryPhoto[] = [];

  Object.entries(STATIC_ASSETS)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([filePath, url], idx) => {
      const fileName = filePath.split('/').pop() || `Moment ${idx + 1}`;
      const manifestEntry = manifestByFile.get(fileName);

      // Avoid showing duplicates when a photo exists in both Supabase and src/assets/gallery/
      if (manifestEntry?.supabaseId && cloudIds.has(manifestEntry.supabaseId)) {
        return;
      }

      const fallbackCaption = fileName
        .replace(/^\d+-/, '')
        .replace(/-[a-f0-9]{6}(?=\.[^.]+$)/i, '')
        .replace(/\.[^.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .trim();

      const caption = manifestEntry?.caption ?? fallbackCaption;
      fromFolder.push({
        id: `static-${idx}-${fileName}`,
        src: url,
        caption,
        alt: caption || `Wedding moment ${idx + 1}`,
        sortOrder: manifestEntry?.sortOrder ?? idx,
        source: 'static',
      });
    });

  const fromConfig = weddingConfig.gallery.images.map((img, idx) => ({
    id: `config-${idx}`,
    src: img.src,
    caption: img.caption || '',
    alt: img.alt || `Wedding moment ${idx + 1}`,
    sortOrder: fromFolder.length + idx,
    source: 'static' as const,
  }));

  return [...fromFolder, ...fromConfig];
}

function openLocalDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser.'));
      return;
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Failed to open local DB.'));
  });
}

async function getIndexedDbPhotos(): Promise<StoredGalleryPhoto[]> {
  try {
    const db = await openLocalDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const rows = (req.result as StoredGalleryPhoto[]) || [];
        rows.sort((a, b) => a.sortOrder - b.sortOrder);
        resolve(rows);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

async function putIndexedDbPhoto(photo: StoredGalleryPhoto): Promise<void> {
  const db = await openLocalDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(photo);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function deleteIndexedDbPhoto(id: string): Promise<void> {
  const db = await openLocalDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function hashBlobHex(blob: Blob): Promise<string> {
  const buf = await blob.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(digest))
    .slice(0, 10)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 * Compresses large DSLR/phone photos client-side to WebP (max 1600px) so 50-100 images
 * load fast for guests and fit comfortably within free-tier storage limits.
 */
export async function compressImageToWebP(
  file: File,
  maxDimension = 1600,
  quality = 0.84
): Promise<{ blob: Blob; dataUrl: string; hash: string }> {
  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Could not decode image: ${file.name}`));
      el.src = bitmapUrl;
    });

    const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
    const targetW = Math.max(1, Math.round(img.width * scale));
    const targetH = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable.');
    }
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (result) => {
          if (result) resolve(result);
          else reject(new Error('Image compression failed.'));
        },
        'image/webp',
        quality
      );
    });

    const dataUrl = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Failed to read compressed image.'));
      reader.readAsDataURL(blob);
    });

    const hash = await hashBlobHex(blob);
    return { blob, dataUrl, hash };
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

export async function loadGalleryPhotos(options?: {
  throwOnCloudError?: boolean;
}): Promise<StoredGalleryPhoto[]> {
  const supabase = getSupabaseClient();

  if (supabase) {
    const { data, error } = await supabase
      .from('gallery_photos')
      .select('id, url, storage_path, caption, sort_order')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });

    if (error && options?.throwOnCloudError) {
      throw new Error(
        error.message || 'Could not load photos from Supabase gallery_photos table.'
      );
    }

    if (!error && data) {
      const cloudPhotos: StoredGalleryPhoto[] = data.map((row, idx) => ({
        id: String(row.id),
        src: String(row.url),
        storagePath: row.storage_path ? String(row.storage_path) : undefined,
        caption: row.caption ? String(row.caption) : '',
        alt: row.caption ? String(row.caption) : `Wedding celebration moment ${idx + 1}`,
        sortOrder: Number(row.sort_order ?? idx),
        source: 'supabase',
      }));
      const cloudIds = new Set(cloudPhotos.map((p) => p.id));
      const staticPhotos = getStaticGalleryPhotos(cloudIds);
      return [...cloudPhotos, ...staticPhotos];
    }
  }

  const staticPhotos = getStaticGalleryPhotos(new Set());
  const localPhotos = await getIndexedDbPhotos();
  return [...localPhotos, ...staticPhotos];
}

export async function adminSignIn(
  email: string,
  password: string
): Promise<{ ok: boolean; message: string }> {
  const supabase = getSupabaseClient();

  if (supabase) {
    const targetEmail = (email || ADMIN_CONFIG_EMAIL).trim();
    if (!targetEmail) {
      return { ok: false, message: 'Enter your Supabase admin email address.' };
    }
    const { error } = await supabase.auth.signInWithPassword({
      email: targetEmail,
      password,
    });
    if (error) {
      return { ok: false, message: error.message || 'Invalid admin credentials.' };
    }
    return { ok: true, message: 'Signed in to cloud gallery admin.' };
  }

  // Local preview password check (only when Supabase backend is not connected)
  const expected =
    (import.meta.env.VITE_ADMIN_PASSWORD as string | undefined)?.trim() ||
    LOCAL_ADMIN_FALLBACK;

  if (password !== expected) {
    return { ok: false, message: 'Incorrect admin password.' };
  }

  return { ok: true, message: 'Unlocked local gallery preview.' };
}

export async function adminHasSession(): Promise<boolean> {
  const supabase = getSupabaseClient();
  if (!supabase) return false;
  const { data } = await supabase.auth.getSession();
  return Boolean(data.session);
}

export async function adminSignOut(): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
}

export async function uploadGalleryPhoto(
  file: File,
  caption: string,
  sortOrder: number
): Promise<{ photo: StoredGalleryPhoto; duplicate: boolean }> {
  const cleanCaption = sanitizeText(
    caption || file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' '),
    120
  );
  const { blob, dataUrl, hash } = await compressImageToWebP(file);
  const supabase = getSupabaseClient();

  if (supabase && isSupabaseConfigured) {
    const storagePath = `photos/${hash}.webp`;

    // Prevent uploading the exact same image content twice
    const { data: existingRows } = await supabase
      .from('gallery_photos')
      .select('id, url, storage_path, caption, sort_order')
      .eq('storage_path', storagePath)
      .limit(1);

    if (existingRows && existingRows.length > 0) {
      const existing = existingRows[0];
      return {
        duplicate: true,
        photo: {
          id: String(existing.id),
          src: String(existing.url),
          storagePath: String(existing.storage_path),
          caption: existing.caption ? String(existing.caption) : '',
          alt: existing.caption ? String(existing.caption) : 'Wedding celebration moment',
          sortOrder: Number(existing.sort_order),
          source: 'supabase',
        },
      };
    }

    const { error: uploadErr } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(storagePath, blob, {
        contentType: 'image/webp',
        cacheControl: '31536000',
        upsert: true,
      });

    if (uploadErr) {
      throw new Error(uploadErr.message || 'Failed to upload image to Supabase Storage.');
    }

    const { data: pub } = supabase.storage.from(BUCKET_NAME).getPublicUrl(storagePath);

    const { data: inserted, error: dbErr } = await supabase
      .from('gallery_photos')
      .insert([
        {
          url: pub.publicUrl,
          storage_path: storagePath,
          caption: cleanCaption || null,
          sort_order: sortOrder,
        },
      ])
      .select('id, url, storage_path, caption, sort_order')
      .single();

    if (dbErr || !inserted) {
      await supabase.storage.from(BUCKET_NAME).remove([storagePath]);
      throw new Error(dbErr?.message || 'Failed to save photo record.');
    }

    return {
      duplicate: false,
      photo: {
        id: String(inserted.id),
        src: String(inserted.url),
        storagePath: String(inserted.storage_path),
        caption: inserted.caption ? String(inserted.caption) : '',
        alt: inserted.caption ? String(inserted.caption) : 'Wedding celebration moment',
        sortOrder: Number(inserted.sort_order),
        source: 'supabase',
      },
    };
  }

  // Prevent duplicate uploads in local IndexedDB mode too
  const existingLocal = await getIndexedDbPhotos();
  const match = existingLocal.find((p) => p.id === `local-${hash}`);
  if (match) {
    return { duplicate: true, photo: match };
  }

  const localPhoto: StoredGalleryPhoto = {
    id: `local-${hash}`,
    src: dataUrl,
    caption: cleanCaption,
    alt: cleanCaption || 'Wedding celebration moment',
    sortOrder,
    source: 'indexeddb',
  };

  await putIndexedDbPhoto(localPhoto);
  return { duplicate: false, photo: localPhoto };
}

export async function updateGalleryPhotoCaption(
  photo: StoredGalleryPhoto,
  caption: string
): Promise<StoredGalleryPhoto> {
  const cleanCaption = sanitizeText(caption, 120);
  const supabase = getSupabaseClient();

  if (photo.source === 'supabase' && supabase) {
    const { error } = await supabase
      .from('gallery_photos')
      .update({ caption: cleanCaption || null })
      .eq('id', photo.id);
    if (error) throw new Error(error.message);
  } else if (photo.source === 'indexeddb') {
    await putIndexedDbPhoto({
      ...photo,
      caption: cleanCaption,
      alt: cleanCaption || 'Wedding celebration moment',
    });
  }

  return {
    ...photo,
    caption: cleanCaption,
    alt: cleanCaption || 'Wedding celebration moment',
  };
}

export async function removeGalleryPhoto(photo: StoredGalleryPhoto): Promise<void> {
  const supabase = getSupabaseClient();

  if (photo.source === 'supabase' && supabase) {
    const { error } = await supabase.from('gallery_photos').delete().eq('id', photo.id);
    if (error) throw new Error(error.message);
    if (photo.storagePath) {
      await supabase.storage.from(BUCKET_NAME).remove([photo.storagePath]);
    }
    return;
  }

  if (photo.source === 'indexeddb') {
    await deleteIndexedDbPhoto(photo.id);
  }
}
