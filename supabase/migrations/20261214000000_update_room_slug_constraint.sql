alter table public.tbgang_bookings
  drop constraint if exists tbgang_bookings_room_slug_check;

alter table public.tbgang_bookings
  add constraint tbgang_bookings_room_slug_check
  check (room_slug in (
    'phong-doi',
    'phong-gia-dinh',
    'deluxe',
    'deluxe-triple',
    'family-room'
  ));
