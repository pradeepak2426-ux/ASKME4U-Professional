-- ASKME4U Professional 2.0
-- Run this whole file in Supabase Dashboard > SQL Editor > New query.
create extension if not exists pgcrypto;

create type public.app_role as enum ('customer','seller','admin');
create type public.order_status as enum ('placed','confirmed','preparing','out_for_delivery','completed','cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  phone text,
  role public.app_role not null default 'customer',
  created_at timestamptz not null default now()
);

create table public.shops (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.profiles(id) on delete cascade,
  name text not null,
  description text,
  address text default 'Arsikere',
  phone text,
  is_approved boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops(id) on delete cascade,
  seller_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  description text,
  category text not null default 'Daily Needs',
  price numeric(10,2) not null check (price > 0),
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references public.profiles(id),
  total_amount numeric(10,2) not null check (total_amount >= 0),
  payment_method text not null default 'COD' check (payment_method in ('COD')),
  payment_status text not null default 'pending',
  status public.order_status not null default 'placed',
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  product_name text not null,
  unit_price numeric(10,2) not null check (unit_price > 0),
  quantity integer not null default 1 check (quantity > 0),
  seller_id uuid references public.profiles(id),
  shop_id uuid references public.shops(id)
);

create index products_active_idx on public.products(is_active, created_at desc);
create index orders_buyer_idx on public.orders(buyer_id, created_at desc);
create index order_items_seller_idx on public.order_items(seller_id);

-- Create profile from signup metadata. Public signup is always customer/seller;
-- admin role must be granted manually by a trusted project owner.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
declare chosen_role public.app_role;
begin
  chosen_role := case when new.raw_user_meta_data->>'role' = 'seller' then 'seller'::public.app_role else 'customer'::public.app_role end;
  insert into public.profiles(id, full_name, phone, role)
  values(new.id, coalesce(new.raw_user_meta_data->>'full_name',''), new.raw_user_meta_data->>'phone', chosen_role);
  if chosen_role = 'seller' and nullif(new.raw_user_meta_data->>'shop_name','') is not null then
    insert into public.shops(owner_id,name) values(new.id,new.raw_user_meta_data->>'shop_name');
  end if;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.current_role()
returns public.app_role language sql stable security definer set search_path=public
as $$ select role from public.profiles where id=auth.uid(); $$;

alter table public.profiles enable row level security;
alter table public.shops enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "profiles read self or admin" on public.profiles for select using (id=auth.uid() or public.current_role()='admin');
create policy "profiles update self" on public.profiles for update using (id=auth.uid()) with check (id=auth.uid() and role=(select p.role from public.profiles p where p.id=auth.uid()));

create policy "approved shops public, owner/admin read" on public.shops for select using (is_approved or owner_id=auth.uid() or public.current_role()='admin');
create policy "seller creates own shop" on public.shops for insert with check (owner_id=auth.uid() and public.current_role()='seller');
create policy "owner/admin update shop" on public.shops for update using (owner_id=auth.uid() or public.current_role()='admin') with check (owner_id=auth.uid() or public.current_role()='admin');

create policy "active products public read" on public.products for select using (is_active or seller_id=auth.uid() or public.current_role()='admin');
create policy "seller adds own product" on public.products for insert with check (seller_id=auth.uid() and public.current_role()='seller' and exists(select 1 from public.shops s where s.id=shop_id and s.owner_id=auth.uid() and s.is_approved));
create policy "seller/admin edits products" on public.products for update using (seller_id=auth.uid() or public.current_role()='admin') with check (seller_id=auth.uid() or public.current_role()='admin');
create policy "seller/admin deletes products" on public.products for delete using (seller_id=auth.uid() or public.current_role()='admin');

create policy "buyer and admin read orders" on public.orders for select using (buyer_id=auth.uid() or public.current_role()='admin' or exists(select 1 from public.order_items oi where oi.order_id=id and oi.seller_id=auth.uid()));
create policy "buyer creates own order" on public.orders for insert with check (buyer_id=auth.uid());
create policy "admin or participating seller updates order" on public.orders for update using (public.current_role()='admin' or exists(select 1 from public.order_items oi where oi.order_id=id and oi.seller_id=auth.uid())) with check (public.current_role()='admin' or exists(select 1 from public.order_items oi where oi.order_id=id and oi.seller_id=auth.uid()));

create policy "buyer seller admin read items" on public.order_items for select using (exists(select 1 from public.orders o where o.id=order_id and o.buyer_id=auth.uid()) or seller_id=auth.uid() or public.current_role()='admin');
create policy "buyer inserts own order items" on public.order_items for insert with check (exists(select 1 from public.orders o where o.id=order_id and o.buyer_id=auth.uid()));

-- IMPORTANT: grant admin only manually after creating your own account:
-- update public.profiles set role='admin' where id='YOUR-AUTH-USER-UUID';
