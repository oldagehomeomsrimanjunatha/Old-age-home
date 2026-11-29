-- ==============================================================================
-- Om Sri Manjunatha Old Age Home - Supabase Database Schema & Permissions Fix
--
-- FIX FOR: "permission denied for table inquiries" (Error 42501)
--
-- Run this script in your Supabase SQL Editor:
-- https://supabase.com/dashboard/project/zerqcfkhqepttaynolck/sql
-- ==============================================================================

-- 1. Ensure Tables Exist
create table if not exists public.inquiries (
    id uuid default gen_random_uuid() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    name text not null,
    phone text not null,
    email text,
    service_type text default 'General Inquiry',
    elder_age text,
    preferred_date text,
    message text,
    source text default 'website',
    status text default 'new'
);

create table if not exists public.gallery_images (
    id uuid default gen_random_uuid() primary key,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    title text not null,
    category text default 'care',
    description text,
    image_url text not null,
    uploaded_by text default 'admin'
);

-- 2. GRANT PERMISSIONS (Fixes Error 42501 "permission denied for table")
grant usage on schema public to postgres, anon, authenticated, service_role;

grant all privileges on table public.inquiries to postgres, anon, authenticated, service_role;
grant all privileges on table public.gallery_images to postgres, anon, authenticated, service_role;

alter default privileges in schema public grant all on tables to postgres, anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to postgres, anon, authenticated, service_role;

-- 3. ENABLE ROW LEVEL SECURITY (RLS) & OPEN POLICIES
alter table public.inquiries enable row level security;
alter table public.gallery_images enable row level security;

-- Inquiries Policies (allow insert from website, and select/update/delete from admin)
drop policy if exists "Allow all inquiries" on public.inquiries;
create policy "Allow all inquiries"
on public.inquiries
for all
to anon, authenticated
using (true)
with check (true);

-- Gallery Policies (allow read on website, and insert/delete from admin)
drop policy if exists "Allow all gallery" on public.gallery_images;
create policy "Allow all gallery"
on public.gallery_images
for all
to anon, authenticated
using (true)
with check (true);

-- 4. Helpful Indexes
create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists gallery_images_created_at_idx on public.gallery_images (created_at desc);

-- 5. Optional Storage Bucket for Photos
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

drop policy if exists "Public Gallery Images Access" on storage.objects;
create policy "Public Gallery Images Access"
on storage.objects for select
to public
using (bucket_id = 'gallery');

drop policy if exists "Public Gallery Images Upload" on storage.objects;
create policy "Public Gallery Images Upload"
on storage.objects for insert
to public
with check (bucket_id = 'gallery');

drop policy if exists "Public Gallery Images Delete" on storage.objects;
create policy "Public Gallery Images Delete"
on storage.objects for delete
to public
using (bucket_id = 'gallery');
