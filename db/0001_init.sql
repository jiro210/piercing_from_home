create extension if not exists btree_gist;
create table profiles (id uuid primary key references auth.users on delete cascade, full_name text, phone text, role text not null default 'CUSTOMER' check (role in ('CUSTOMER','ADMIN')));
create table services (id text primary key, name text not null, price int not null check (price >= 0), duration_minutes int not null default 45, is_active boolean not null default true);
create table distance_zones (id serial primary key, name text not null, travel_fee int not null check (travel_fee >= 0), is_active boolean not null default true);
create table bookings (
  id uuid primary key default gen_random_uuid(), user_id uuid not null references profiles, service_id text not null references services, zone_id int not null references distance_zones,
  customer_name text not null, customer_phone text not null, address text not null, slot tstzrange not null,
  estimated_amount int not null, deposit_amount int not null, actual_amount int, hold_until timestamptz not null,
  status text not null default 'AWAITING_DEPOSIT' check (status in ('AWAITING_DEPOSIT','DEPOSIT_PAID','CONFIRMED','COMPLETED','CANCELLED','EXPIRED','NEEDS_ADMIN_REVIEW')),
  created_at timestamptz not null default now(),
  exclude using gist (slot with &&) where (status in ('AWAITING_DEPOSIT','DEPOSIT_PAID','CONFIRMED','NEEDS_ADMIN_REVIEW')));
create function is_admin() returns boolean language sql stable security definer set search_path = public as $$ select exists(select 1 from profiles where id = auth.uid() and role = 'ADMIN') $$;
create function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$ begin insert into profiles(id) values (new.id); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();
-- giá, phí, cọc do server tính; khách không ghi trực tiếp vào bookings
create function create_booking(p_service text, p_zone int, p_name text, p_phone text, p_address text, p_start timestamptz) returns bookings language plpgsql security definer set search_path = public as $$
declare s services; z distance_zones; b bookings;
begin
  if auth.uid() is null then raise exception 'LOGIN_REQUIRED'; end if;
  if p_start <= now() then raise exception 'PAST_TIME'; end if;
  select * into s from services where id = p_service and is_active; if not found then raise exception 'BAD_SERVICE'; end if;
  select * into z from distance_zones where id = p_zone and is_active; if not found then raise exception 'BAD_ZONE'; end if;
  update bookings set status = 'EXPIRED' where status = 'AWAITING_DEPOSIT' and hold_until < now();
  insert into bookings(user_id, service_id, zone_id, customer_name, customer_phone, address, slot, estimated_amount, deposit_amount, hold_until)
  values (auth.uid(), s.id, z.id, p_name, p_phone, p_address, tstzrange(p_start, p_start + make_interval(mins => s.duration_minutes)), s.price + z.travel_fee, ((s.price + z.travel_fee) * 30 + 99999) / 100000 * 1000, now() + interval '10 minutes')
  returning * into b;
  return b;
end $$;
alter table profiles enable row level security; alter table services enable row level security; alter table distance_zones enable row level security; alter table bookings enable row level security;
create policy read_own on profiles for select using (id = auth.uid() or is_admin());
create policy update_own on profiles for update using (id = auth.uid());
revoke insert, update, delete on profiles from anon, authenticated; grant update (full_name, phone) on profiles to authenticated;
create policy catalog on services for select using (is_active or is_admin());
create policy catalog_admin on services for all using (is_admin());
create policy zones on distance_zones for select using (is_active or is_admin());
create policy zones_admin on distance_zones for all using (is_admin());
create policy own_bookings on bookings for select using (user_id = auth.uid() or is_admin());
create policy admin_bookings on bookings for update using (is_admin());
