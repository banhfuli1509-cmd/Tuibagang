-- Bổ sung cột ghi chú nội bộ cho lễ tân, giữ nguyên RLS tbgang_is_booking_admin() và column-level GRANT.
alter table public.tbgang_bookings
  add column if not exists internal_notes text
  check (internal_notes is null or char_length(internal_notes) <= 2000);

grant update (internal_notes) on public.tbgang_bookings to authenticated;

create or replace function tbgang_booking_private.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

revoke all on function tbgang_booking_private.touch_updated_at() from public, anon, authenticated;

drop trigger if exists tbgang_booking_update_internal_notes on public.tbgang_bookings;
create trigger tbgang_booking_update_internal_notes
before update of internal_notes on public.tbgang_bookings
for each row execute function tbgang_booking_private.touch_updated_at();
