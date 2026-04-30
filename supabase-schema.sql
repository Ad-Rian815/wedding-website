-- ─────────────────────────────────────────────────────────────
-- Run this in your Supabase SQL Editor
-- ─────────────────────────────────────────────────────────────

create table if not exists guests (
  id           uuid primary key default gen_random_uuid(),
  name         text not null unique,
  email        text,
  invited      boolean not null default true,
  attending    boolean,
  guest_count  int default 1,
  meal_choice  text,
  message      text,
  song_request text,
  created_at   timestamptz not null default now()
);

-- Index for fast look-ups by name
create index if not exists guests_name_idx on guests (lower(name));

-- Row Level Security: allow anonymous insert (RSVP) + service-role full access
alter table guests enable row level security;

-- Public can only INSERT (submit RSVP)
create policy "Public can insert" on guests
  for insert to anon with check (true);

-- Only service role can select / update / delete (admin panel)
create policy "Service role full access" on guests
  for all to service_role using (true);


-- ─── Seed data (optional sample guests) ────────────────────
insert into guests (name, email, invited) values
  ('Emma Clarke',  'emma@example.com',   true),
  ('Oliver Reed',  'oliver@example.com', true),
  ('Amelia Chen',  'amelia@example.com', true),
  ('James Park',   'james@example.com',  true),
  ('Lily Patel',   'lily@example.com',   true),
  ('Daniel Kim',   'daniel@example.com', true)
on conflict (name) do nothing;
