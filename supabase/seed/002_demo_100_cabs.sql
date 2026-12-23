-- =============================================================================
-- CabJatra — Phase 1 Demo Seed (Steps 1–4 Only)
-- Seeds: 10 Partners, 100 Drivers, 100 Yellow-Board Cabs, 5 Sample Bookings
-- Run AFTER 001_cabjatra_schema.sql in Supabase Dashboard -> SQL Editor
-- Idempotent: Safe to re-run (uses ON CONFLICT DO NOTHING)
-- =============================================================================

-- 1. Seed 10 Fleet Partners across Odisha
insert into public.partners (partner_code, name, contact_person, phone, email, city, commission_percent)
values
  ('PTR-01', 'Kalinga Royal Travels',      'Suresh Mohanty',    '+919437010001', 'kalinga@demo.cabjatra.com',    'Bhubaneswar', 10.00),
  ('PTR-02', 'Utkal Fleet Services',       'Prakash Patnaik',   '+919437010002', 'utkal@demo.cabjatra.com',      'Bhubaneswar', 10.00),
  ('PTR-03', 'Ekamra Cab Hub',             'Manoj Sahoo',       '+919437010003', 'ekamra@demo.cabjatra.com',     'Bhubaneswar',  9.50),
  ('PTR-04', 'Jagannath Yatra Cabs',       'Biswajit Panda',    '+919437010004', 'jagannath@demo.cabjatra.com',  'Puri',        10.00),
  ('PTR-05', 'Marine Drive Wheels',        'Dipak Mishra',      '+919437010005', 'marinedrive@demo.cabjatra.com','Puri',        10.50),
  ('PTR-06', 'Silver City Transports',     'Ranjan Das',        '+919437010006', 'silvercity@demo.cabjatra.com', 'Kataka',      10.00),
  ('PTR-07', 'Barabati Express Fleet',     'Alok Swain',        '+919437010007', 'barabati@demo.cabjatra.com',   'Kataka',      10.00),
  ('PTR-08', 'Konark Sun Mobility',        'Hemant Nayak',      '+919437010008', 'konark@demo.cabjatra.com',     'Konark',      11.00),
  ('PTR-09', 'Sambalpuri Highway Cabs',    'Santosh Behera',    '+919437010009', 'sambalpuri@demo.cabjatra.com', 'Sambalpur',   10.00),
  ('PTR-10', 'South Odisha Fleet Co.',     'Kishore Jena',      '+919437010010', 'southodisha@demo.cabjatra.com','Berhampur',   10.00)
on conflict (partner_code) do nothing;

-- 2. Seed 100 Verified Drivers (10 drivers linked to each of the 10 partners)
with first_names as (
  select array[
    'Rajesh', 'Subham', 'Bikash', 'Manoj', 'Sandeep',
    'Rakesh', 'Deepak', 'Santosh', 'Prakash', 'Ashok',
    'Debasis', 'Amiya', 'Tapan', 'Satyajit', 'Kamal',
    'Nabin', 'Pabitra', 'Srikant', 'Bijay', 'Ramesh'
  ] as arr
),
last_names as (
  select array[
    'Mohanty', 'Patnaik', 'Sahoo', 'Swain', 'Nayak',
    'Behera', 'Panda', 'Mishra', 'Das', 'Jena',
    'Rout', 'Mohapatra', 'Tripathy', 'Biswal', 'Pradhan'
  ] as arr
),
partner_list as (
  select
    id,
    city,
    row_number() over (order by partner_code) as p_idx
  from public.partners
  order by partner_code
  limit 10
),
driver_rows as (
  select
    g as n,
    p.id as partner_id,
    p.city,
    f.arr[((g - 1) % array_length(f.arr, 1)) + 1]
      || ' ' ||
      l.arr[(((g - 1) / 2) % array_length(l.arr, 1)) + 1] as full_name,
    '+9198610' || lpad(g::text, 5, '0') as phone,
    'OD' || lpad(
      case p.city
        when 'Bhubaneswar' then '02'
        when 'Puri' then '13'
        when 'Kataka' then '05'
        when 'Konark' then '13'
        when 'Sambalpur' then '15'
        else '07'
      end,
      2, '0'
    ) || '202' || (g % 5)::text || lpad((1000000 + g * 137)::text, 7, '0') as license_number
  from generate_series(1, 100) as g
  join partner_list p on p.p_idx = ((g - 1) / 10) + 1
  cross join first_names f
  cross join last_names l
)
insert into public.drivers (
  driver_code,
  partner_id,
  full_name,
  phone,
  license_number,
  experience_years,
  city,
  is_verified,
  availability_status
)
select
  'DRV-' || lpad(n::text, 3, '0'),
  partner_id,
  full_name,
  phone,
  license_number,
  2 + (n % 10),
  city,
  true,
  case
    when n % 7 = 0 then 'assigned'
    when n % 15 = 0 then 'offline'
    else 'available'
  end
from driver_rows
on conflict (driver_code) do nothing;

-- 3. Seed 100 Yellow-Board Commercial Cabs (1:1 connected to the 100 drivers & their partners)
with driver_map as (
  select
    d.id as driver_id,
    d.partner_id,
    d.city,
    d.availability_status,
    substring(d.driver_code from 5)::int as n
  from public.drivers d
  where d.driver_code like 'DRV-%'
)
insert into public.vehicles (
  vehicle_code,
  partner_id,
  default_driver_id,
  category,
  model,
  registration_number,
  plate_type,
  seating_capacity,
  luggage_capacity,
  ac_available,
  per_km_rate,
  city,
  fleet_status
)
select
  'CAB-' || lpad(n::text, 3, '0'),
  partner_id,
  driver_id,
  case
    when n <= 20 then 'Hatchback'
    when n <= 55 then 'Prime Sedan'
    when n <= 85 then 'Innova Crysta / SUV'
    else 'Tempo Traveller / Urbania'
  end as category,
  case
    when n <= 10 then 'Maruti Swift'
    when n <= 20 then 'Maruti WagonR'
    when n <= 40 then 'Maruti Swift Dzire'
    when n <= 55 then 'Toyota Etios'
    when n <= 72 then 'Toyota Innova Crysta'
    when n <= 85 then 'Maruti Ertiga'
    when n <= 93 then 'Force Urbania (12-Seater)'
    else 'Tempo Traveller (17-Seater)'
  end as model,
  'OD-' ||
  case city
    when 'Bhubaneswar' then '02'
    when 'Puri' then '13'
    when 'Kataka' then '05'
    when 'Konark' then '13'
    when 'Sambalpur' then '15'
    else '07'
  end || '-CJ-' || lpad((1000 + n)::text, 4, '0') as registration_number,
  'yellow_board',
  case
    when n <= 55 then 4
    when n <= 85 then 7
    when n <= 93 then 12
    else 17
  end as seating_capacity,
  case
    when n <= 20 then 2
    when n <= 55 then 3
    when n <= 85 then 5
    else 10
  end as luggage_capacity,
  true,
  case
    when n <= 20 then 11.00
    when n <= 55 then 13.00
    when n <= 85 then 18.00
    else 28.00
  end as per_km_rate,
  city,
  case
    when availability_status = 'assigned' then 'allocated'
    when availability_status = 'offline' then 'maintenance'
    else 'available'
  end as fleet_status
from driver_map
on conflict (vehicle_code) do nothing;

-- 4. Seed 5 Sample Bookings covering Steps 01–04
insert into public.bookings (
  reference_code,
  draft_id,
  customer_name,
  phone,
  pickup_location,
  drop_location,
  travel_date,
  travel_time,
  trip_type,
  vehicle_category,
  passengers,
  estimated_fare,
  booking_status,
  form_status,
  partner_status,
  cab_status,
  is_submitted,
  is_abandoned,
  follow_up_status,
  source_page,
  last_activity_at,
  submitted_at
)
values
  -- 01a. Incomplete Booking WITH phone (Follow-Up Ready)
  (null, '11111111-1111-4111-8111-111111111101', 'Rahul Sharma', '+919437211101',
   'Bhubaneswar Master Canteen', 'Puri Golden Beach', current_date + 2, null, 'outstation', 'Prime Sedan', 3, 1850,
   'INCOMPLETE_BOOKING', 'INCOMPLETE', 'NOT_ASSIGNED', 'NOT_ALLOCATED',
   false, false, 'PENDING', '/book-cab', now() - interval '25 minutes', null),

  -- 01b. Incomplete Booking WITHOUT phone (Anonymous Draft)
  (null, '11111111-1111-4111-8111-111111111102', null, null,
   'BBI Airport Terminal 1', 'Konark Sun Temple', current_date + 4, null, 'outstation', 'Innova Crysta / SUV', null, 2850,
   'INCOMPLETE_BOOKING', 'STARTED', 'NOT_ASSIGNED', 'NOT_ALLOCATED',
   false, false, 'PENDING', '/cab-service-in-bhubaneswar', now() - interval '2 hours', null),

  -- 02. Booking Received (awaiting partner assignment)
  ('CJ-1001', '11111111-1111-4111-8111-111111111103', 'Ananya Mishra', '+919437211103',
   'BBI Airport Terminal 1', 'Puri Swargadwar Hotel', current_date + 1, '14:30', 'airport', 'Innova Crysta / SUV', 5, 2350,
   'BOOKING_RECEIVED', 'SUBMITTED', 'NOT_ASSIGNED', 'NOT_ALLOCATED',
   true, false, 'CONVERTED', '/services/airport-transfers', now() - interval '40 minutes', now() - interval '40 minutes'),

  -- 03. Partner Assigned (partner checking availability)
  ('CJ-1002', '11111111-1111-4111-8111-111111111104', 'Siddharth Panda', '+919437211104',
   'Infocity Patia Gate 2', 'Master Canteen Railway Station', current_date + 1, '10:00', 'local', 'Prime Sedan', 2, 499,
   'PARTNER_ASSIGNED', 'SUBMITTED', 'ASSIGNED', 'NOT_ALLOCATED',
   true, false, 'CONVERTED', '/services/local-city-rides', now() - interval '1 hour', now() - interval '1 hour'),

  -- 04. Cab Allocated (specific cab & driver connected)
  ('CJ-1003', '11111111-1111-4111-8111-111111111105', 'Priya Das', '+919437211105',
   'CDA Sector 6, Kataka', 'BBI Airport Terminal 1', current_date + 1, '06:15', 'airport', 'Prime Sedan', 2, 999,
   'CAB_ALLOCATED', 'SUBMITTED', 'ACCEPTED', 'ALLOCATED',
   true, false, 'CONVERTED', '/book-online-taxi-in-kataka', now() - interval '2 hours', now() - interval '2 hours')
on conflict (draft_id) do nothing;

-- 5. Connect Partner Assigned & Cab Allocated bookings to real partners, vehicles & drivers
insert into public.booking_assignments (booking_id, partner_id, vehicle_id, driver_id, is_current, assigned_by)
select
  b.id,
  v.partner_id,
  case when b.booking_status = 'CAB_ALLOCATED' then v.id else null end,
  case when b.booking_status = 'CAB_ALLOCATED' then v.default_driver_id else null end,
  true,
  'Admin'
from public.bookings b
join public.vehicles v on
  (b.reference_code = 'CJ-1002' and v.vehicle_code = 'CAB-021') or
  (b.reference_code = 'CJ-1003' and v.vehicle_code = 'CAB-051')
where not exists (
  select 1 from public.booking_assignments ba where ba.booking_id = b.id
);

-- 6. Verification Summary
select
  (select count(*) from public.partners) as total_partners,
  (select count(*) from public.drivers) as total_drivers,
  (select count(*) from public.vehicles) as total_cabs,
  (select count(*) from public.bookings) as total_sample_bookings;
