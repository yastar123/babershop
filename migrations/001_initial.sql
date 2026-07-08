-- NobleCut Database Migration 001
-- Run this on your Supabase project via SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ────────────────────────────────────────────
-- BOOKINGS TABLE
-- ────────────────────────────────────────────
create table if not exists public.bookings (
  id          uuid        default uuid_generate_v4() primary key,
  name        text        not null,
  phone       text        not null,
  service     text        not null,
  barber      text,
  date        date        not null,
  time        text        not null,
  status      text        not null default 'pending'
                check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  notes       text,
  created_at  timestamptz default now()
);

-- Enable Row Level Security
alter table public.bookings enable row level security;

-- Anyone (public) can submit a booking
create policy "public_insert_bookings"
  on public.bookings for insert
  with check (true);

-- Only authenticated users (admins) can read all bookings
create policy "admins_select_bookings"
  on public.bookings for select
  using (auth.role() = 'authenticated');

-- Only authenticated users can update booking status
create policy "admins_update_bookings"
  on public.bookings for update
  using (auth.role() = 'authenticated');

-- Only authenticated users can delete bookings
create policy "admins_delete_bookings"
  on public.bookings for delete
  using (auth.role() = 'authenticated');
