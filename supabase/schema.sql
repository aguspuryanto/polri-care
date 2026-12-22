-- POLRI CARE schema baseline (development only).
-- Apply RLS policies and review data protection controls before any real personal data is stored.

create extension if not exists pgcrypto;

create type public.report_status as enum (
  'submitted', 'received', 'verification', 'assigned', 'in_progress',
  'need_more_info', 'resolved', 'closed', 'rejected', 'reopened'
);

create table public.regions (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.regions(id),
  code text unique,
  name text not null,
  region_type text not null check (region_type in ('polda','polres','polsek','village','other')),
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  region_id uuid references public.regions(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.roles (
  id smallint generated always as identity primary key,
  code text not null unique check (code in ('citizen','officer','supervisor','admin','super_admin')),
  name text not null
);

create table public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role_id smallint not null references public.roles(id),
  primary key (user_id, role_id)
);

create table public.report_categories (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  description text,
  is_active boolean not null default true
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  ticket_number text not null unique,
  reporter_id uuid not null references public.profiles(id),
  category_id uuid not null references public.report_categories(id),
  region_id uuid references public.regions(id),
  title text not null check (char_length(title) between 5 and 120),
  description text not null check (char_length(description) between 10 and 3000),
  incident_address text,
  incident_latitude numeric(10,7),
  incident_longitude numeric(10,7),
  status public.report_status not null default 'submitted',
  is_sensitive boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index reports_reporter_created_idx on public.reports(reporter_id, created_at desc);
create index reports_region_status_idx on public.reports(region_id, status, created_at desc);

create table public.report_attachments (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  storage_path text not null,
  media_type text not null check (media_type in ('image','video','document')),
  mime_type text not null,
  file_size_bytes bigint not null check (file_size_bytes > 0),
  uploaded_by uuid not null references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.report_assignments (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  assigned_to uuid not null references public.profiles(id),
  assigned_by uuid not null references public.profiles(id),
  assigned_at timestamptz not null default now(),
  ended_at timestamptz
);

create table public.report_status_logs (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  old_status public.report_status,
  new_status public.report_status not null,
  note text,
  changed_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table public.report_followups (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  author_id uuid not null references public.profiles(id),
  note text not null check (char_length(note) between 1 and 3000),
  visibility text not null default 'citizen_visible'
    check (visibility in ('citizen_visible','internal')),
  created_at timestamptz not null default now()
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  resource_type text not null,
  resource_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Enable RLS. Policies are intentionally not permissive by default.
alter table public.regions enable row level security;
alter table public.profiles enable row level security;
alter table public.roles enable row level security;
alter table public.user_roles enable row level security;
alter table public.report_categories enable row level security;
alter table public.reports enable row level security;
alter table public.report_attachments enable row level security;
alter table public.report_assignments enable row level security;
alter table public.report_status_logs enable row level security;
alter table public.report_followups enable row level security;
alter table public.notifications enable row level security;
alter table public.audit_logs enable row level security;

-- Seed reference data only.
insert into public.roles (code, name) values
  ('citizen', 'Masyarakat'),
  ('officer', 'Petugas'),
  ('supervisor', 'Supervisor'),
  ('admin', 'Administrator'),
  ('super_admin', 'Super Administrator')
on conflict (code) do nothing;

insert into public.report_categories (code, name, description) values
  ('K01', 'Gangguan Keamanan', 'Gangguan keamanan lingkungan'),
  ('K02', 'Kriminalitas', 'Informasi atau pengaduan dugaan tindak kriminal'),
  ('K03', 'Kehilangan Barang', 'Laporan kehilangan barang atau dokumen'),
  ('K04', 'Fasilitas Umum', 'Pengaduan terkait fasilitas umum'),
  ('K05', 'Ketertiban Masyarakat', 'Gangguan ketertiban masyarakat'),
  ('K06', 'Lainnya', 'Aspirasi dan pengaduan lainnya')
on conflict (code) do nothing;
