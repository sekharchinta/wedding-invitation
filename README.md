# Wedding Invitation Website — Jagadish & Padmini

A modern minimal luxury Hindu wedding invitation website built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, featuring bespoke **Lord Ganapathi** and **Radha–Krishna** watercolor-and-champagne-gold illustrations framing the hero section.

---

## Quick Start (Local Development)

```bash
cd /home/sekhar/wedding_invitation
npm install
npm run dev
```

Run checks and production build:

```bash
npm run lint
npm run build
npm run preview
```

---

## Hidden Gallery Admin Panel (`/admin`) & Storage Guide

There is **no link anywhere in the public UI** to the admin panel. Open **`/admin`** directly in your browser address bar (e.g., `https://your-site.vercel.app/admin`).

### Do you need a Database for 50–100 Photos?

Because Vercel hosts a static React frontend, photos uploaded in a browser without a backend would only stay on that single device. For **50–100 wedding photos**, you have two free choices:

#### Option A — Zero-DB Static Mode (Simplest, No External Account Needed)
1. Place your compressed `.jpg` or `.webp` photos directly inside `src/assets/gallery/`.
2. Commit and `git push` to GitHub — Vercel will automatically rebuild and serve all 50–100 photos globally over its CDN in the stepped Polaroid carousel.

#### Option C — Archive / Sync Supabase Photos into `src/assets/gallery/`
Whenever you want a permanent Git backup of photos uploaded via `/admin` into Supabase:
```bash
npm run sync:gallery
```
This downloads any new Supabase gallery photos into `src/assets/gallery/` and updates `src/assets/gallery/manifest.json` (deduplicated automatically so photos never appear twice).

#### Option B — Free Supabase Cloud Gallery (Upload/Caption/Delete Live from `/admin`)
Supabase's free tier includes **1 GB storage** (50–100 WebP-compressed photos take only **~20–40 MB**) plus real password authentication:
1. Create a free project on [Supabase](https://supabase.com).
2. Run [`supabase/gallery_schema.sql`](supabase/gallery_schema.sql) in **Supabase → SQL Editor**.
3. Create an Admin user in **Supabase → Authentication → Users → Add User** (email + your chosen password).
4. Add `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, and optionally `VITE_ADMIN_EMAIL` in **Vercel → Project Settings → Environment Variables** and redeploy.
5. Visit `/admin`, unlock with your password, and batch-upload 50–100 photos (automatically compressed to WebP before upload).

*(When Supabase is not configured, `/admin` runs in **Local Browser Preview Mode** using browser IndexedDB so you can test the Polaroid carousel locally; default local preview password is `jagadish-padmini-2026` unless `VITE_ADMIN_PASSWORD` is set.)*

---

## Making Other Updates

All wedding copy, schedule items, venue address, map links, and sharing text live in:

- [`src/data/weddingConfig.ts`](src/data/weddingConfig.ts)

---

## Deployment (GitHub + Vercel)

`vercel.json` is included so direct navigation to `/admin` works seamlessly on Vercel. Pushing to `main` on GitHub automatically triggers a fresh Vercel deployment when connected.
