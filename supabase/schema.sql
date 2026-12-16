create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 display_name text,
 created_at timestamptz default now()
);
create table if not exists public.seller_plans (
 user_id uuid primary key references auth.users(id) on delete cascade,
 plan text not null default 'free',
 created_at timestamptz default now()
);
create table if not exists public.listings (
 id uuid primary key default gen_random_uuid(),
 seller_id uuid not null references auth.users(id) on delete cascade,
 title text not null,
 description text not null,
 price numeric(12,2) not null check(price >= 0),
 currency text not null default 'EUR',
 country text not null,
 status text not null default 'active',
 created_at timestamptz default now()
);
create table if not exists public.conversations (
 id uuid primary key default gen_random_uuid(),
 listing_id uuid references public.listings(id) on delete set null,
 buyer_id uuid references auth.users(id) on delete cascade,
 seller_id uuid references auth.users(id) on delete cascade,
 created_at timestamptz default now()
);
create table if not exists public.messages (
 id uuid primary key default gen_random_uuid(),
 conversation_id uuid references public.conversations(id) on delete cascade,
 sender_id uuid references auth.users(id) on delete cascade,
 body text not null,
 created_at timestamptz default now()
);
create table if not exists public.ad_campaigns (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid references auth.users(id) on delete cascade,
 title text not null,
 status text not null default 'pending',
 created_at timestamptz default now()
);
create table if not exists public.reports (
 id uuid primary key default gen_random_uuid(),
 reporter_id uuid references auth.users(id) on delete cascade,
 listing_id uuid references public.listings(id) on delete cascade,
 reason text not null,
 created_at timestamptz default now()
);
alter table public.profiles enable row level security;
alter table public.seller_plans enable row level security;
alter table public.listings enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.ad_campaigns enable row level security;
alter table public.reports enable row level security;
create policy "profiles readable" on public.profiles for select using (true);
create policy "users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "users read own plan" on public.seller_plans for select using (auth.uid() = user_id);
create policy "public read active listings" on public.listings for select using (status = 'active');
create policy "seller insert own listings" on public.listings for insert with check (auth.uid() = seller_id);
create policy "seller update own listings" on public.listings for update using (auth.uid() = seller_id);
create policy "seller delete own listings" on public.listings for delete using (auth.uid() = seller_id);
create policy "participants read conversations" on public.conversations for select using (auth.uid() = buyer_id or auth.uid() = seller_id);
create policy "buyer create conversation" on public.conversations for insert with check (auth.uid() = buyer_id);
create policy "participants read messages" on public.messages for select using (
 exists(select 1 from public.conversations c where c.id = conversation_id and (c.buyer_id = auth.uid() or c.seller_id = auth.uid()))
);
create policy "participants send messages" on public.messages for insert with check (auth.uid() = sender_id and exists(
 select 1 from public.conversations c where c.id = conversation_id and (c.buyer_id = auth.uid() or c.seller_id = auth.uid())
));
create policy "owners read campaigns" on public.ad_campaigns for select using (auth.uid() = owner_id);
create policy "owners create campaigns" on public.ad_campaigns for insert with check (auth.uid() = owner_id);
create policy "users create reports" on public.reports for insert with check (auth.uid() = reporter_id);
create or replace function public.create_profile_for_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
 insert into public.profiles(id) values(new.id) on conflict do nothing;
 insert into public.seller_plans(user_id,plan) values(new.id,'free') on conflict do nothing;
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.create_profile_for_new_user();
