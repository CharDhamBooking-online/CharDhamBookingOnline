create extension if not exists pgcrypto;

create type public.travel_option as enum ('road', 'air');
create type public.enquiry_status as enum ('new', 'contacted', 'converted', 'closed');
create type public.booking_status as enum ('pending', 'confirmed', 'in_progress', 'completed', 'cancelled');
create type public.payment_status as enum ('pending', 'paid', 'failed', 'refunded');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('admin', 'manager')),
  created_at timestamptz not null default now()
);

create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

create table public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  travel_option public.travel_option not null,
  description text not null default '',
  price numeric(12, 2),
  price_note text,
  details jsonb not null default '{}'::jsonb,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint packages_price_nonnegative check (price is null or price >= 0)
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null unique,
  reference text not null unique,
  full_name text not null check (char_length(full_name) between 2 and 100),
  mobile text not null check (char_length(mobile) between 8 and 20),
  email text not null check (char_length(email) <= 254),
  travel_option public.travel_option not null,
  package_name text,
  preferred_date date not null,
  adults integer not null check (adults between 1 and 30),
  children integer not null default 0 check (children between 0 and 30),
  pickup_location text not null check (char_length(pickup_location) between 2 and 120),
  special_requirements text,
  message text,
  status public.enquiry_status not null default 'new',
  notification_status text not null default 'pending' check (notification_status in ('pending', 'sent', 'failed')),
  business_notified_at timestamptz,
  customer_acknowledged_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index enquiries_created_at_idx on public.enquiries (created_at desc);
create index enquiries_status_idx on public.enquiries (status, created_at desc);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  enquiry_id uuid references public.enquiries (id) on delete set null,
  package_id uuid references public.packages (id) on delete set null,
  status public.booking_status not null default 'pending',
  travel_option public.travel_option not null,
  travel_date date not null,
  customer_name text not null,
  customer_mobile text not null,
  customer_email text not null,
  party_size integer not null check (party_size between 1 and 60),
  total_amount numeric(12, 2),
  currency text not null default 'INR' check (currency = 'INR'),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint bookings_amount_nonnegative check (total_amount is null or total_amount >= 0),
  constraint bookings_enquiry_unique unique (enquiry_id)
);
create index bookings_created_at_idx on public.bookings (created_at desc);
create index bookings_status_idx on public.bookings (status, created_at desc);

create table public.hotels (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  location text not null,
  description text not null default '',
  facilities text[] not null default '{}',
  room_types text[] not null default '{}',
  image_url text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.vehicles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  vehicle_type text not null,
  seating_capacity integer not null check (seating_capacity > 0),
  features text[] not null default '{}',
  image_url text,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings (id) on delete restrict,
  provider text not null default 'razorpay' check (provider = 'razorpay'),
  provider_order_id text unique,
  provider_payment_id text unique,
  amount numeric(12, 2) not null check (amount > 0),
  currency text not null default 'INR' check (currency = 'INR'),
  status public.payment_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index payments_booking_id_idx on public.payments (booking_id);

create table public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table public.enquiry_rate_limits (
  key text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

create function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();
create trigger packages_set_updated_at before update on public.packages
  for each row execute function public.set_updated_at();
create trigger enquiries_set_updated_at before update on public.enquiries
  for each row execute function public.set_updated_at();
create trigger bookings_set_updated_at before update on public.bookings
  for each row execute function public.set_updated_at();
create trigger hotels_set_updated_at before update on public.hotels
  for each row execute function public.set_updated_at();
create trigger vehicles_set_updated_at before update on public.vehicles
  for each row execute function public.set_updated_at();
create trigger payments_set_updated_at before update on public.payments
  for each row execute function public.set_updated_at();
create trigger site_settings_set_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();

create function public.consume_enquiry_rate_limit(p_key text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_count integer;
begin
  insert into public.enquiry_rate_limits (key, window_started_at, request_count)
  values (p_key, now(), 1)
  on conflict (key) do update
  set
    window_started_at = case
      when public.enquiry_rate_limits.window_started_at < now() - interval '1 hour' then now()
      else public.enquiry_rate_limits.window_started_at
    end,
    request_count = case
      when public.enquiry_rate_limits.window_started_at < now() - interval '1 hour' then 1
      else public.enquiry_rate_limits.request_count + 1
    end
  returning request_count into current_count;
  return current_count <= 5;
end;
$$;

create function public.create_booking_from_enquiry(p_enquiry_id uuid, p_reference text)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  enquiry_record public.enquiries%rowtype;
  booking_id uuid;
begin
  if not public.is_admin() then
    raise exception 'Admin access required';
  end if;

  select * into enquiry_record
  from public.enquiries
  where id = p_enquiry_id
  for update;

  if not found then
    raise exception 'Enquiry not found';
  end if;

  if exists (select 1 from public.bookings where enquiry_id = p_enquiry_id) then
    raise exception 'A booking already exists for this enquiry';
  end if;

  insert into public.bookings (
    reference,
    enquiry_id,
    travel_option,
    travel_date,
    customer_name,
    customer_mobile,
    customer_email,
    party_size,
    notes
  ) values (
    p_reference,
    enquiry_record.id,
    enquiry_record.travel_option,
    enquiry_record.preferred_date,
    enquiry_record.full_name,
    enquiry_record.mobile,
    enquiry_record.email,
    enquiry_record.adults + enquiry_record.children,
    enquiry_record.message
  )
  returning id into booking_id;

  update public.enquiries set status = 'converted' where id = enquiry_record.id;
  return booking_id;
end;
$$;

alter table public.profiles enable row level security;
alter table public.admin_users enable row level security;
alter table public.packages enable row level security;
alter table public.enquiries enable row level security;
alter table public.bookings enable row level security;
alter table public.hotels enable row level security;
alter table public.vehicles enable row level security;
alter table public.payments enable row level security;
alter table public.site_settings enable row level security;
alter table public.enquiry_rate_limits enable row level security;

create policy "Users read their own profile" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "Admins manage profiles" on public.profiles
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Users read their own admin role" on public.admin_users
  for select to authenticated using (user_id = (select auth.uid()));

create policy "Public read published packages" on public.packages
  for select to anon, authenticated using (published);
create policy "Admins manage packages" on public.packages
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage enquiries" on public.enquiries
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Admins manage bookings" on public.bookings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Public read published hotels" on public.hotels
  for select to anon, authenticated using (published);
create policy "Admins manage hotels" on public.hotels
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Public read published vehicles" on public.vehicles
  for select to anon, authenticated using (published);
create policy "Admins manage vehicles" on public.vehicles
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage payments" on public.payments
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "Public read published settings" on public.site_settings
  for select to anon, authenticated using ((value ->> 'published') = 'true');
create policy "Admins manage site settings" on public.site_settings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

grant select on public.packages, public.hotels, public.vehicles, public.site_settings to anon, authenticated;
grant select on public.profiles, public.admin_users to authenticated;
grant select, insert, update, delete on public.profiles, public.packages, public.enquiries,
  public.bookings, public.hotels, public.vehicles, public.payments, public.site_settings to authenticated;
grant all on public.profiles, public.admin_users, public.packages, public.enquiries,
  public.bookings, public.hotels, public.vehicles, public.payments, public.site_settings,
  public.enquiry_rate_limits to service_role;
revoke all on public.enquiries, public.bookings, public.payments, public.enquiry_rate_limits from anon;
revoke all on public.enquiry_rate_limits from anon, authenticated;
revoke all on function public.consume_enquiry_rate_limit(text) from public, anon, authenticated;
grant execute on function public.consume_enquiry_rate_limit(text) to service_role;
revoke all on function public.create_booking_from_enquiry(uuid, text) from public, anon;
grant execute on function public.create_booking_from_enquiry(uuid, text) to authenticated;
