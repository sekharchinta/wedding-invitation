import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const galleryDir = path.join(rootDir, 'src', 'assets', 'gallery');
const manifestPath = path.join(galleryDir, 'manifest.json');

async function loadEnv() {
  const envPath = path.join(rootDir, '.env');
  try {
    const raw = await fs.readFile(envPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
      if (!process.env[key]) {
        process.env[key] = val;
      }
    }
  } catch {
    // .env is optional if variables are already exported in shell
  }
}

function slugify(input) {
  return (input || 'moment')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'moment';
}

async function main() {
  await loadEnv();

  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error(
      'Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. Add them to .env or export them first.'
    );
    process.exit(1);
  }

  const endpoint = `${supabaseUrl.replace(/\/+$/, '')}/rest/v1/gallery_photos?select=id,url,caption,sort_order&order=sort_order.asc,created_at.asc`;
  const res = await fetch(endpoint, {
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
    },
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`Failed to fetch gallery_photos (${res.status}): ${body}`);
    process.exit(1);
  }

  const rows = await res.json();
  await fs.mkdir(galleryDir, { recursive: true });

  const manifest = [];

  for (let i = 0; i < rows.length; i += 1) {
    const row = rows[i];
    const orderPrefix = String(i + 1).padStart(3, '0');
    const urlPath = new URL(row.url).pathname;
    const ext = path.extname(urlPath) || '.webp';
    const fileName = `${orderPrefix}-${slugify(row.caption)}-${String(row.id).slice(0, 6)}${ext}`;
    const destPath = path.join(galleryDir, fileName);

    let exists = false;
    try {
      await fs.access(destPath);
      exists = true;
    } catch {
      exists = false;
    }

    if (!exists) {
      const imgRes = await fetch(row.url);
      if (!imgRes.ok) {
        console.warn(`Skipping ${row.url} (HTTP ${imgRes.status})`);
        continue;
      }
      const buffer = Buffer.from(await imgRes.arrayBuffer());
      await fs.writeFile(destPath, buffer);
      console.log(`Downloaded ${fileName}`);
    } else {
      console.log(`Cached ${fileName}`);
    }

    manifest.push({
      supabaseId: String(row.id),
      fileName,
      caption: row.caption ? String(row.caption) : '',
      sortOrder: Number(row.sort_order ?? i),
    });
  }

  await fs.writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(`Synced ${manifest.length} photo(s) into src/assets/gallery/.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
