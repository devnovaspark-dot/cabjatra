-- =============================================================================
-- CabJatra — Phase 1 Schema (Steps 1–4 Only: No Razorpay / No AiSensy Yet)
-- Stages: INCOMPLETE_BOOKING -> BOOKING_RECEIVED -> PARTNER_ASSIGNED -> CAB_ALLOCATED
-- Run this first in Supabase Dashboard -> SQL Editor
-- =============================================================================

create extension if not exists pgcrypto;

-- 1. Helper trigger to auto-update updated_at columns
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Partners Table
create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  partner_code text unique not null,
  name text not null,
  contact_person text not null,
  phone text unique not null,
  email text,
  city text not null,
  commission_percent numeric(5,2) not null default 10.00,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Drivers Table (connected to partners)
create table if not exists public.drivers (
  id uuid primary key default gen_random_uuid(),
  driver_code text unique not null,
  partner_id uuid not null references public.partners(id) on delete restrict,
  full_name text not null,
  phone text unique not null,
  license_number text unique not null,
  experience_years int not null default 3,
  languages text[] not null default array['Odia', 'Hindi', 'English'],
  city text not null,
  is_verified boolean not null default true,
  availability_status text not null default 'available'
    check (availability_status in ('available', 'assigned', 'offline')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 4. Vehicles Table (100+ yellow-board cabs connected to partners & drivers)
create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  vehicle_code text unique not null,
  partner_id uuid not null references public.partners(id) on delete restrict,
  default_driver_id uuid unique references public.drivers(id) on delete set null,
  category text not null
    check (category in ('Hatchback', 'Prime Sedan', 'Innova Crysta / SUV', 'Tempo Traveller / Urbania')),
  model text not null,
  registration_number text unique not null,
  plate_type text not null default 'yellow_board'
    check (plate_type in ('yellow_board')),
  seating_capacity int not null,
  luggage_capacity int not null default 3,
  ac_available boolean not null default true,
  per_km_rate numeric(8,2) not null,
  city text not null,
  fleet_status text not null default 'available'
    check (fleet_status in ('available', 'allocated', 'maintenance')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 5. Bookings Table (Phase 1: Steps 1–4 + CANCELLED)
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference_code text unique,
  draft_id uuid unique not null default gen_random_uuid(),
  customer_name text,
  phone text,
  email text,
  pickup_location text,
  drop_location text,
  travel_date date,
  travel_time time,
  trip_type text
    check (trip_type is null or trip_type in ('airport', 'local', 'outstation', 'hourly')),
  vehicle_category text,
  passengers int,
  flight_number text,
  notes text,
  estimated_fare numeric(10,2),

  -- Phase 1 primary statuses (Steps 01–04)
  booking_status text not null default 'INCOMPLETE_BOOKING'
    check (booking_status in (
      'INCOMPLETE_BOOKING',
      'BOOKING_RECEIVED',
      'PARTNER_ASSIGNED',
      'CAB_ALLOCATED',
      'CANCELLED'
    )),

  -- Operational sub-statuses for Steps 01–04
  form_status text not null default 'STARTED'
    check (form_status in ('STARTED', 'INCOMPLETE', 'SUBMITTED')),
  partner_status text not null default 'NOT_ASSIGNED'
    check (partner_status in ('NOT_ASSIGNED', 'ASSIGNED', 'ACCEPTED')),
  cab_status text not null default 'NOT_ALLOCATED'
    check (cab_status in ('NOT_ALLOCATED', 'ALLOCATED')),

  -- Draft & follow-up flags
  is_submitted boolean not null default false,
  is_abandoned boolean not null default false,
  follow_up_status text default 'PENDING'
    check (follow_up_status in ('PENDING', 'CONTACTED', 'CONVERTED', 'CLOSED')),
  follow_up_attempts int not null default 0,
  source_page text,
  last_activity_at timestamptz not null default now(),
  submitted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 6. Booking Assignments (connects booking <-> partner <-> vehicle <-> driver)
create table if not exists public.booking_assignments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  partner_id uuid not null references public.partners(id) on delete restrict,
  vehicle_id uuid references public.vehicles(id) on delete set null,
  driver_id uuid references public.drivers(id) on delete set null,
  is_current boolean not null default true,
  assigned_by text not null default 'Admin',
  assigned_at timestamptz not null default now()
);

-- 7. Booking Events (immutable audit trail)
create table if not exists public.booking_events (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  previous_status text,
  new_status text not null,
  action text not null,
  actor_role text not null
    check (actor_role in ('customer', 'admin', 'partner', 'system')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

-- Indexes for fast lookups & Admin filtering
create index if not exists idx_drivers_partner_id on public.drivers(partner_id);
create index if not exists idx_vehicles_partner_id on public.vehicles(partner_id);
create index if not exists idx_vehicles_category on public.vehicles(category);
create index if not exists idx_vehicles_city on public.vehicles(city);
create index if not exists idx_bookings_status_activity on public.bookings(booking_status, last_activity_at desc);
create index if not exists idx_bookings_phone on public.bookings(phone);
create index if not exists idx_booking_assignments_booking on public.booking_assignments(booking_id);
create index if not exists idx_booking_events_booking on public.booking_events(booking_id);

-- Updated-at triggers
drop trigger if exists trg_partners_updated_at on public.partners;
create trigger trg_partners_updated_at before update on public.partners
for each row execute function public.set_updated_at();

drop trigger if exists trg_drivers_updated_at on public.drivers;
create trigger trg_drivers_updated_at before update on public.drivers
for each row execute function public.set_updated_at();

drop trigger if exists trg_vehicles_updated_at on public.vehicles;
create trigger trg_vehicles_updated_at before update on public.vehicles
for each row execute function public.set_updated_at();

drop trigger if exists trg_bookings_updated_at on public.bookings;
create trigger trg_bookings_updated_at before update on public.bookings
for each row execute function public.set_updated_at();

-- Helpful joined view to inspect all 100 cabs with their driver & partner
create or replace view public.fleet_overview as
select
  v.vehicle_code,
  v.registration_number,
  v.category,
  v.model,
  v.city,
  v.seating_capacity,
  v.per_km_rate,
  v.fleet_status,
  d.driver_code,
  d.full_name as driver_name,
  d.phone as driver_phone,
  d.license_number,
  d.availability_status as driver_status,
  p.partner_code,
  p.name as partner_name,
  p.phone as partner_phone
from public.vehicles v
join public.partners p on p.id = v.partner_id
left join public.drivers d on d.id = v.default_driver_id
order by v.vehicle_code;

-- Enable Row Level Security (RLS) on all Phase 1 tables
alter table public.partners enable row level security;
alter table public.drivers enable row level security;
alter table public.vehicles enable row level security;
alter table public.bookings enable row level security;
alter table public.booking_assignments enable row level security;
alter table public.booking_events enable row level security;

-- Admin access policies (users with app_metadata.role = 'admin')
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'partners',
    'drivers',
    'vehicles',
    'bookings',
    'booking_assignments',
    'booking_events'
  ]
  loop
    execute format('drop policy if exists "admin_full_access_%I" on public.%I', tbl, tbl);
    execute format(
      'create policy "admin_full_access_%I" on public.%I for all to authenticated using ((auth.jwt() -> ''app_metadata'' ->> ''role'') = ''admin'') with check ((auth.jwt() -> ''app_metadata'' ->> ''role'') = ''admin'')',
      tbl, tbl
    );
  end loop;
end $$;
