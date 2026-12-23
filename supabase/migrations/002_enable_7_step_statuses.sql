-- Enable all 7 booking workflow statuses on public.bookings
alter table public.bookings
drop constraint if exists bookings_booking_status_check;

alter table public.bookings
add constraint bookings_booking_status_check
check (booking_status in (
  'INCOMPLETE_BOOKING',
  'BOOKING_RECEIVED',
  'PARTNER_ASSIGNED',
  'CAB_ALLOCATED',
  'DETAILS_PARTIALLY_SHARED',
  'BOOKING_CONFIRMED',
  'TRIP_COMPLETED',
  'CANCELLED'
));
