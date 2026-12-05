import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Check,
  Cloud,
  Eye,
  EyeOff,
  HardDrive,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Trash2,
} from 'lucide-react';
import {
  ADMIN_CONFIG_EMAIL,
  adminHasSession,
  adminSignIn,
  adminSignOut,
  loadGalleryPhotos,
  removeGalleryPhoto,
  updateGalleryPhotoCaption,
  uploadGalleryPhoto,
  type StoredGalleryPhoto,
} from '../lib/galleryStore';
import { isSupabaseConfigured } from '../lib/supabase';
import { LotusMark } from '../components/LotusMark';

export function AdminGalleryPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [checkingSession, setCheckingSession] = useState(isSupabaseConfigured);
  const [email, setEmail] = useState(ADMIN_CONFIG_EMAIL);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [photos, setPhotos] = useState<StoredGalleryPhoto[]>([]);
  const [loadingPhotos, setLoadingPhotos] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ done: number; total: number } | null>(
    null
  );
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [editingCaptions, setEditingCaptions] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;
    adminHasSession()
      .then((has) => {
        if (active) setUnlocked(has);
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!unlocked) return;
    let active = true;
    loadGalleryPhotos({ throwOnCloudError: true })
      .then((list) => {
        if (!active) return;
        setPhotos(list);
        const map: Record<string, string> = {};
        for (const p of list) map[p.id] = p.caption;
        setEditingCaptions(map);
      })
      .catch((err) => {
        if (active) {
          setErrorMessage(
            err instanceof Error ? err.message : 'Unable to load gallery photos.'
          );
        }
      })
      .finally(() => {
        if (active) setLoadingPhotos(false);
      });
    return () => {
      active = false;
    };
  }, [unlocked]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setSigningIn(true);
    const res = await adminSignIn(email, password);
    setSigningIn(false);

    if (!res.ok) {
      setAuthError(res.message);
      return;
    }
    setPassword('');
    setLoadingPhotos(true);
    setUnlocked(true);
  };

  const handleSignOut = async () => {
    await adminSignOut();
    setUnlocked(false);
  };

  const handleFilesSelected = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;

    const imageFiles = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      setErrorMessage('Please select valid image files (JPG, PNG, or WebP).');
      return;
    }

    setErrorMessage('');
    setStatusMessage('');
    setUploading(true);
    setUploadProgress({ done: 0, total: imageFiles.length });

    let nextOrder = photos.length > 0 ? Math.max(...photos.map((p) => p.sortOrder)) + 1 : 0;
    const added: StoredGalleryPhoto[] = [];
    let duplicateCount = 0;

    try {
      for (let i = 0; i < imageFiles.length; i += 1) {
        const file = imageFiles[i];
        const result = await uploadGalleryPhoto(file, '', nextOrder);
        if (result.duplicate) {
          duplicateCount += 1;
        } else {
          nextOrder += 1;
          added.push(result.photo);
        }
        setUploadProgress({ done: i + 1, total: imageFiles.length });
      }
      if (added.length > 0) {
        setPhotos((prev) => [...prev, ...added]);
        setEditingCaptions((prev) => {
          const next = { ...prev };
          for (const item of added) next[item.id] = item.caption;
          return next;
        });
      }

      if (added.length > 0 && duplicateCount > 0) {
        setStatusMessage(
          `Added ${added.length} new photo(s); skipped ${duplicateCount} duplicate(s) already in gallery.`
        );
      } else if (added.length > 0) {
        setStatusMessage(
          `Added ${added.length} ${added.length === 1 ? 'photo' : 'photos'} to the gallery.`
        );
      } else if (duplicateCount > 0) {
        setStatusMessage(
          `Skipped ${duplicateCount} duplicate ${duplicateCount === 1 ? 'photo' : 'photos'} already in the gallery.`
        );
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
      setUploadProgress(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSaveCaption = async (photo: StoredGalleryPhoto) => {
    const nextCaption = editingCaptions[photo.id] ?? '';
    setSavingId(photo.id);
    setErrorMessage('');
    try {
      const updated = await updateGalleryPhotoCaption(photo, nextCaption);
      setPhotos((prev) => prev.map((p) => (p.id === photo.id ? updated : p)));
      setStatusMessage('Caption saved.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to save caption.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (photo: StoredGalleryPhoto) => {
    setErrorMessage('');
    try {
      await removeGalleryPhoto(photo);
      setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
      setStatusMessage('Photo removed.');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Failed to delete photo.');
    }
  };

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory text-wine">
        <Loader2 className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-gold/35 bg-white/80 p-8 shadow-[0_16px_42px_-20px_rgba(73,59,50,0.22)]">
          <div className="text-center">
            <LotusMark className="mx-auto h-9 w-11 text-gold-muted" />
            <p className="mt-4 text-[0.6875rem] font-medium uppercase tracking-[0.24em] text-muted">
              Private Gallery Admin
            </p>
            <h1 className="mt-1.5 font-serif text-3xl font-medium text-wine">
              Jagadish &amp; Padmini
            </h1>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            {isSupabaseConfigured && !ADMIN_CONFIG_EMAIL && (
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-medium uppercase tracking-[0.18em] text-body"
                >
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="mt-1.5 block min-h-[44px] w-full rounded-xl border border-gold/40 bg-ivory px-4 py-2 text-sm text-body focus:border-wine focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-body"
              >
                Admin Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="block min-h-[44px] w-full rounded-xl border border-gold/40 bg-ivory py-2 pl-4 pr-11 text-sm text-body focus:border-wine focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-wine"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p role="alert" className="text-xs font-medium text-wine">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={signingIn}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-wine px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-wine-dark disabled:opacity-65"
            >
              {signingIn ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
              <span>{signingIn ? 'Verifying...' : 'Unlock Gallery Manager'}</span>
            </button>
          </form>

          <div className="mt-6 border-t border-gold/25 pt-5 text-center">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-muted hover:text-wine"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Return to Invitation</span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gold/30 pb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted">
              Hidden Admin Panel
            </p>
            <h1 className="mt-1 font-serif text-3xl font-medium text-wine sm:text-4xl">
              Gallery Manager
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/#gallery"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-gold/50 bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-body hover:bg-beige/50"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>View Gallery</span>
            </a>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-wine/30 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-wine hover:bg-wine/5"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Lock</span>
            </button>
          </div>
        </div>

        {/* Storage Mode Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-gold/35 bg-beige/45 p-4 text-xs leading-relaxed text-body sm:text-sm">
          {isSupabaseConfigured ? (
            <>
              <Cloud className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
              <div>
                <strong className="font-semibold text-wine">Cloud Storage Connected:</strong>{' '}
                Uploaded photos are compressed to WebP (~150–350 KB each) and stored in Supabase
                Storage so every guest opening the invitation sees them automatically.
              </div>
            </>
          ) : (
            <>
              <HardDrive className="mt-0.5 h-4 w-4 shrink-0 text-wine" />
              <div>
                <strong className="font-semibold text-wine">Local Browser Preview Mode:</strong>{' '}
                Photos uploaded here are saved in this browser&apos;s IndexedDB for previewing
                and will only be visible on this device. To share 50–100 uploaded photos across all
                guests&apos; phones, either connect free Supabase Storage (see{' '}
                <code className="rounded bg-ivory px-1.5 py-0.5">supabase/gallery_schema.sql</code>)
                or drop compressed photos into{' '}
                <code className="rounded bg-ivory px-1.5 py-0.5">src/assets/gallery/</code> and
                push to GitHub (zero DB needed).
              </div>
            </>
          )}
        </div>

        {/* Batch Upload Dropzone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            handleFilesSelected(e.dataTransfer.files);
          }}
          className="mt-6 rounded-2xl border-2 border-dashed border-gold/55 bg-white/70 p-8 text-center transition-colors hover:border-wine/50"
        >
          <ImagePlus className="mx-auto h-9 w-9 text-wine/80" strokeWidth={1.5} />
          <h2 className="mt-3 font-serif text-2xl font-medium text-wine">
            Upload Wedding Photos
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
            Select or drag &amp; drop up to 50–100 photos at once. Images are automatically
            resized and optimized to WebP before saving.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFilesSelected(e.target.files)}
            className="sr-only"
            id="admin-gallery-upload"
          />

          <label
            htmlFor="admin-gallery-upload"
            className={`mt-5 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-wine px-7 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-wine-dark ${
              uploading ? 'pointer-events-none opacity-65' : ''
            }`}
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>
                  Uploading {uploadProgress?.done ?? 0} / {uploadProgress?.total ?? 0}...
                </span>
              </>
            ) : (
              <>
                <ImagePlus className="h-4 w-4" />
                <span>Choose Photos</span>
              </>
            )}
          </label>
        </div>

        {statusMessage && (
          <p
            role="status"
            className="mt-4 rounded-xl border border-sage/40 bg-sage/10 px-4 py-2.5 text-sm text-body"
          >
            {statusMessage}
          </p>
        )}

        {errorMessage && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-wine/35 bg-wine/5 px-4 py-2.5 text-sm text-wine"
          >
            {errorMessage}
          </p>
        )}

        {/* Uploaded Photos Grid */}
        <div className="mt-8">
          <h2 className="font-serif text-2xl font-medium text-wine">
            Current Gallery ({photos.length})
          </h2>

          {loadingPhotos ? (
            <div className="mt-6 flex items-center gap-2 text-sm text-muted">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Loading photos...</span>
            </div>
          ) : photos.length === 0 ? (
            <p className="mt-4 text-sm text-muted">
              No photos uploaded yet. The public page currently shows the decorative keepsake
              until you add your first photo above.
            </p>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((photo, index) => (
                <div
                  key={photo.id}
                  className="flex flex-col rounded-2xl border border-gold/30 bg-white p-4 shadow-xs"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-beige/40">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-2 top-2 rounded-full bg-charcoal/75 px-2.5 py-0.5 text-[0.65rem] uppercase tracking-wider text-ivory">
                      #{index + 1} • {photo.source}
                    </span>
                  </div>

                  {photo.source !== 'static' ? (
                    <div className="mt-3 flex items-center gap-2">
                      <input
                        type="text"
                        value={editingCaptions[photo.id] ?? ''}
                        onChange={(e) =>
                          setEditingCaptions((prev) => ({
                            ...prev,
                            [photo.id]: e.target.value,
                          }))
                        }
                        placeholder="Add Polaroid caption..."
                        className="min-h-[38px] flex-1 rounded-lg border border-gold/35 bg-ivory px-3 text-xs text-body focus:border-wine focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveCaption(photo)}
                        disabled={savingId === photo.id}
                        aria-label="Save caption"
                        className="inline-flex h-[38px] items-center justify-center rounded-lg border border-gold/45 bg-beige/50 px-3 text-xs font-medium text-wine hover:bg-beige"
                      >
                        {savingId === photo.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Check className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(photo)}
                        aria-label="Delete photo"
                        className="inline-flex h-[38px] items-center justify-center rounded-lg border border-wine/25 px-3 text-xs text-wine hover:bg-wine/10"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ) : (
                    <p className="mt-3 text-xs text-muted">
                      Bundled static image ({photo.caption || 'gallery asset'}).
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
