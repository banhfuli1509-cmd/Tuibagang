create schema tbgang_booking_private;

create table public.tbgang_bookings (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null unique,
  booking_code text not null unique default replace(gen_random_uuid()::text, '-', ''),
  full_name text not null check (char_length(btrim(full_name)) between 1 and 120),
  contact text not null check (char_length(btrim(contact)) between 1 and 160),
  room_slug text not null check (room_slug in ('deluxe', 'deluxe-triple', 'family-room')),
  check_in date not null,
  check_out date not null check (check_out > check_in),
  guests integer not null check (guests between 1 and 6),
  note text check (char_length(note) <= 1000),
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index tbgang_bookings_created_idx on public.tbgang_bookings (created_at desc, id desc);

alter table public.tbgang_bookings enable row level security;
revoke all on public.tbgang_bookings from public, anon, authenticated;
grant select on public.tbgang_bookings to authenticated;
grant update (status) on public.tbgang_bookings to authenticated;

create function public.tbgang_is_booking_admin()
returns boolean
language sql stable security invoker set search_path = ''
as $$
  select auth.uid() is not null
    and coalesce(auth.jwt() -> 'app_metadata' -> 'tuibagang_booking_admin' = 'true'::jsonb, false);
$$;

revoke all on function public.tbgang_is_booking_admin() from public, anon, authenticated;
grant execute on function public.tbgang_is_booking_admin() to authenticated;

create policy tbgang_booking_admin_read on public.tbgang_bookings
for select to authenticated using ((select public.tbgang_is_booking_admin()));

create policy tbgang_booking_admin_update on public.tbgang_bookings
for update to authenticated
using ((select public.tbgang_is_booking_admin()))
with check ((select public.tbgang_is_booking_admin()));

create function tbgang_booking_private.update_status()
returns trigger language plpgsql set search_path = '' as $$
begin
  if old.status = new.status then
    return new;
  end if;
  if not (
    (old.status = 'pending' and new.status in ('confirmed', 'cancelled'))
    or (old.status = 'confirmed' and new.status in ('completed', 'cancelled'))
  ) then
    raise exception 'Invalid booking status transition' using errcode = '23514';
  end if;
  new.updated_at := now();
  return new;
end;
$$;
revoke all on function tbgang_booking_private.update_status() from public, anon, authenticated;

create trigger tbgang_booking_update_status
before update of status on public.tbgang_bookings
for each row execute function tbgang_booking_private.update_status();

-- Public API functions are invokers; privileged implementation lives outside the exposed schema.
create function tbgang_booking_private.create_booking(
  p_request_id uuid, p_full_name text, p_contact text, p_room_slug text,
  p_check_in date, p_check_out date, p_guests integer, p_note text
)
returns table (
  booking_code text, room_slug text, check_in date, check_out date, guests integer, status text
)
language plpgsql security definer set search_path = ''
as $$
declare
  request public.tbgang_bookings%rowtype;
begin
  if p_request_id is null then
    raise exception 'Missing request identifier' using errcode = '22023';
  end if;

  select b.* into request from public.tbgang_bookings b where b.request_id = p_request_id;
  if not found then
    if p_check_in < (now() at time zone 'Asia/Ho_Chi_Minh')::date then
      raise exception 'Check-in date is in the past' using errcode = '22023';
    end if;

    insert into public.tbgang_bookings (
      request_id, full_name, contact, room_slug, check_in, check_out, guests, note
    ) values (
      p_request_id, btrim(p_full_name), btrim(p_contact), p_room_slug, p_check_in,
      p_check_out, p_guests, nullif(btrim(p_note), '')
    ) on conflict (request_id) do nothing;

    select b.* into strict request from public.tbgang_bookings b where b.request_id = p_request_id;
  end if;

  if (request.full_name, request.contact, request.room_slug, request.check_in, request.check_out,
      request.guests, request.note) is distinct from
     (btrim(p_full_name), btrim(p_contact), p_room_slug, p_check_in, p_check_out,
      p_guests, nullif(btrim(p_note), '')) then
    raise exception 'Request identifier already in use' using errcode = '22023';
  end if;

  return query select request.booking_code, request.room_slug, request.check_in, request.check_out,
    request.guests, request.status;
end;
$$;

create function tbgang_booking_private.lookup_booking(p_code text)
returns table (
  booking_code text, room_slug text, check_in date, check_out date, guests integer, status text
)
language sql stable security definer set search_path = ''
as $$
  select b.booking_code, b.room_slug, b.check_in, b.check_out, b.guests, b.status
  from public.tbgang_bookings b
  where lower(btrim(p_code)) ~ '^[0-9a-f]{32}$'
    and b.booking_code = lower(btrim(p_code));
$$;

create function public.tbgang_create_booking(
  p_request_id uuid, p_full_name text, p_contact text, p_room_slug text,
  p_check_in date, p_check_out date, p_guests integer, p_note text
)
returns table (
  booking_code text, room_slug text, check_in date, check_out date, guests integer, status text
)
language sql security invoker set search_path = ''
as $$
  select * from tbgang_booking_private.create_booking(
    p_request_id, p_full_name, p_contact, p_room_slug, p_check_in, p_check_out, p_guests, p_note
  );
$$;

create function public.tbgang_lookup_booking(p_code text)
returns table (
  booking_code text, room_slug text, check_in date, check_out date, guests integer, status text
)
language sql stable security invoker set search_path = ''
as $$
  select * from tbgang_booking_private.lookup_booking(p_code);
$$;

revoke all on schema tbgang_booking_private from public, anon, authenticated;
grant usage on schema tbgang_booking_private to anon, authenticated;
revoke all on function tbgang_booking_private.create_booking(uuid, text, text, text, date, date, integer, text)
  from public, anon, authenticated;
revoke all on function tbgang_booking_private.lookup_booking(text) from public, anon, authenticated;
revoke all on function public.tbgang_create_booking(uuid, text, text, text, date, date, integer, text)
  from public, anon, authenticated;
revoke all on function public.tbgang_lookup_booking(text) from public, anon, authenticated;

grant execute on function tbgang_booking_private.create_booking(uuid, text, text, text, date, date, integer, text)
  to anon, authenticated;
grant execute on function tbgang_booking_private.lookup_booking(text) to anon, authenticated;
grant execute on function public.tbgang_create_booking(uuid, text, text, text, date, date, integer, text)
  to anon, authenticated;
grant execute on function public.tbgang_lookup_booking(text) to anon, authenticated;
