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

## Making Future Updates

All wedding copy, schedule items, venue address, map links, and sharing text live in a single centralized file:

- [`src/data/weddingConfig.ts`](src/data/weddingConfig.ts)

### Common Edits
- **Update Event Times / Add Haldi or Mehendi:** Edit the `events` array in [`src/data/weddingConfig.ts`](src/data/weddingConfig.ts).
- **Update Venue or Google Maps Link:** Edit `venue` in [`src/data/weddingConfig.ts`](src/data/weddingConfig.ts).
- **Enable Photo Gallery:** Add images under `public/images/gallery/`, list them in `gallery.images`, and set `gallery.enabled: true`.
- **Re-enable Optional RSVP:** Set `rsvp.enabled: true` in `weddingConfig.ts`, import `<RSVPSection />` in [`src/App.tsx`](src/App.tsx), and optionally configure Supabase using [`supabase/schema.sql`](supabase/schema.sql) and `.env`.
- **Update Link Preview Metadata:** Update `<title>` and `og:*` tags in [`index.html`](index.html) and [`public/images/invitation-og.jpg`](public/images/invitation-og.jpg).

---

## Pushing to GitHub & Deploying to Vercel

### 1. Push to GitHub
Create a new repository on GitHub (for example `wedding-invitation`), then run:

```bash
cd /home/sekhar/wedding_invitation
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### 2. Deploy to Vercel
**Option A — Vercel Dashboard (Recommended, automatic deploys on every `git push`):**
1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Click **Add New → Project** and import your GitHub repository.
3. Keep Framework Preset set to **Vite** (`npm run build`, output directory `dist`).
4. *(Optional)* Set `VITE_PUBLIC_SITE_URL` in **Environment Variables** to your final public URL.
5. Click **Deploy**.

**Option B — Vercel CLI:**
```bash
npx vercel login
npx vercel --prod
```

After deployment, test the live URL on mobile & desktop and verify the WhatsApp link preview.
