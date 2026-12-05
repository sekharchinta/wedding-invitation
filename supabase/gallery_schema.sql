-- Supabase Storage + Table setup for Wedding Gallery (50-100+ photos)
-- Run this in Supabase Dashboard -> SQL Editor to enable cloud gallery uploads via /admin.

-- 1. Create public storage bucket for compressed WebP wedding photos
insert into storage.buckets (id, name, public)
values ('wedding-gallery', 'wedding-gallery', true)
on conflict (id) do nothing;

-- Allow anyone visiting the invitation to view gallery images
drop policy if exists "Public gallery read" on storage.objects;
create policy "Public gallery read"
  on storage.objects
  for select
  to public
  using (bucket_id = 'wedding-gallery');

-- Only authenticated admin users can upload or delete gallery images
drop policy if exists "Admin gallery insert" on storage.objects;
create policy "Admin gallery insert"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'wedding-gallery');

drop policy if exists "Admin gallery delete" on storage.objects;
create policy "Admin gallery delete"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'wedding-gallery');

-- 2. Create gallery metadata table (captions & ordering)
create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  url text not null,
  storage_path text not null,
  caption text check (caption is null or char_length(caption) <= 120),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.gallery_photos enable row level security;

-- Grant explicit table privileges for Supabase publishable / anon & authenticated roles
grant usage on schema public to anon, authenticated;
grant select on table public.gallery_photos to anon, authenticated;
grant insert, update, delete on table public.gallery_photos to authenticated;

-- Public invitation guests can read gallery photos
drop policy if exists "Public gallery rows read" on public.gallery_photos;
create policy "Public gallery rows read"
  on public.gallery_photos
  for select
  to public
  using (true);

-- Authenticated admin can insert, update captions, and delete photos
drop policy if exists "Admin gallery rows insert" on public.gallery_photos;
create policy "Admin gallery rows insert"
  on public.gallery_photos
  for insert
  to authenticated
  with check (true);

drop policy if exists "Admin gallery rows update" on public.gallery_photos;
create policy "Admin gallery rows update"
  on public.gallery_photos
  for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Admin gallery rows delete" on public.gallery_photos;
create policy "Admin gallery rows delete"
  on public.gallery_photos
  for delete
  to authenticated
  using (true);
