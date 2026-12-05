-- Supabase SQL schema for private, secure Wedding RSVP storage
-- Run this inside your Supabase SQL Editor when ready to enable live RSVPs.

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(trim(full_name)) between 2 and 120),
  attending boolean not null,
  guest_count integer not null default 1 check (guest_count between 0 and 10),
  message text check (message is null or char_length(message) <= 600),
  created_at timestamptz not null default now()
);

-- Enable Row-Level Security so public visitors CANNOT read other guests' RSVPs
alter table public.rsvps enable row level security;

-- Allow anonymous invitation guests to submit an RSVP (INSERT only)
drop policy if exists "Allow public RSVP insert" on public.rsvps;
create policy "Allow public RSVP insert"
  on public.rsvps
  for insert
  to anon
  with check (
    char_length(trim(full_name)) >= 2
    and (
      (attending = true and guest_count between 1 and 10)
      or (attending = false and guest_count = 0)
    )
  );

-- Only authenticated project owners (or Supabase Studio dashboard admins) can read/export RSVPs
drop policy if exists "Allow authenticated owner select" on public.rsvps;
create policy "Allow authenticated owner select"
  on public.rsvps
  for select
  to authenticated
  using (true);
