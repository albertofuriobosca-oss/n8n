-- ============================================================================
-- El Cubo Gaming — esquema de base de datos (Supabase / PostgreSQL)
-- Ejecutar en el SQL editor de Supabase, en orden.
-- ============================================================================

create extension if not exists "uuid-ossp";

-- ----------------------------------------------------------------------------
-- ENUMS
-- ----------------------------------------------------------------------------
create type user_role as enum ('member', 'admin');
create type gamer_level as enum ('bronze', 'silver', 'gold', 'elite');
create type zone_type as enum ('pro', 'ps5', 'racing');
create type reservation_status as enum ('pending', 'confirmed', 'cancelled', 'completed', 'no_show');
create type payment_method as enum ('stripe', 'paypal', 'bizum', 'local', 'points');
create type payment_status as enum ('pending', 'paid', 'failed', 'refunded');
create type order_status as enum ('pending', 'paid', 'preparing', 'ready', 'delivered', 'cancelled');
create type tournament_status as enum ('upcoming', 'open', 'in_progress', 'finished', 'cancelled');
create type promo_status as enum ('draft', 'active', 'expired');

-- ----------------------------------------------------------------------------
-- PROFILES (extiende auth.users)
-- ----------------------------------------------------------------------------
create table profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  nickname text unique not null,
  phone text,
  avatar_url text,
  role user_role not null default 'member',
  level gamer_level not null default 'bronze',
  xp integer not null default 0,
  points integer not null default 0,
  hours_played numeric(10, 2) not null default 0,
  total_bookings integer not null default 0,
  birthday date,
  language text not null default 'es' check (language in ('es', 'va')),
  client_code text unique not null default upper(substr(replace(uuid_generate_v4()::text, '-', ''), 1, 8)),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index idx_profiles_nickname on profiles (nickname);
create index idx_profiles_role on profiles (role);

-- ----------------------------------------------------------------------------
-- STATIONS (puestos físicos por zona)
-- ----------------------------------------------------------------------------
create table stations (
  id uuid primary key default uuid_generate_v4(),
  zone zone_type not null,
  code text not null, -- e.g. "PC-01", "PS5-02", "SIM-01"
  label text not null,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  unique (zone, code)
);

-- ----------------------------------------------------------------------------
-- PRICING PLANS (tarifas y bonos por zona, editable desde el admin)
-- ----------------------------------------------------------------------------
create table pricing_plans (
  id uuid primary key default uuid_generate_v4(),
  zone zone_type not null,
  name text not null,
  kind text not null check (kind in ('rate', 'bonus')),
  duration_minutes integer not null,
  price_cents integer not null,
  includes text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0
);

-- ----------------------------------------------------------------------------
-- RESERVATIONS
-- ----------------------------------------------------------------------------
create table reservations (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles (id) on delete cascade,
  station_id uuid not null references stations (id) on delete restrict,
  zone zone_type not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  duration_minutes integer not null,
  price_cents integer not null,
  points_used integer not null default 0,
  status reservation_status not null default 'confirmed',
  notes text,
  created_at timestamptz not null default now(),
  constraint valid_range check (ends_at > starts_at)
);

create index idx_reservations_user on reservations (user_id);
create index idx_reservations_station_time on reservations (station_id, starts_at, ends_at);

-- Evita solapamientos de reservas en el mismo puesto
create extension if not exists btree_gist;
alter table reservations
  add constraint no_overlapping_reservations
  exclude using gist (
    station_id with =,
    tstzrange(starts_at, ends_at) with &&
  )
  where (status in ('pending', 'confirmed'));

-- ----------------------------------------------------------------------------
-- REWARDS: transacciones de puntos/XP
-- ----------------------------------------------------------------------------
create table reward_transactions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles (id) on delete cascade,
  points integer not null,
  xp integer not null default 0,
  reason text not null, -- 'booking', 'referral', 'birthday', 'challenge', 'redeem', 'admin_adjustment'
  reference_id uuid,
  created_at timestamptz not null default now()
);

create table rewards_catalog (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  cost_points integer not null,
  reward_type text not null, -- 'free_hour', 'racing_time', 'ps5_session', 'drink', 'snack', 'other'
  is_active boolean not null default true,
  stock integer,
  icon text
);

create table reward_redemptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references profiles (id) on delete cascade,
  reward_id uuid not null references rewards_catalog (id),
  status text not null default 'pending' check (status in ('pending', 'fulfilled', 'cancelled')),
  created_at timestamptz not null default now()
);

create table weekly_challenges (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text not null,
  xp_reward integer not null default 0,
  points_reward integer not null default 0,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  is_active boolean not null default true
);

create table challenge_completions (
  id uuid primary key default uuid_generate_v4(),
  challenge_id uuid not null references weekly_challenges (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  completed_at timestamptz not null default now(),
  unique (challenge_id, user_id)
);

-- ----------------------------------------------------------------------------
-- TOURNAMENTS
-- ----------------------------------------------------------------------------
create table tournaments (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  game text not null, -- 'valorant', 'fortnite', 'lol', 'eafc', 'cod', 'cs2'
  description text,
  banner_url text,
  format text, -- '1v1', '5v5', 'battle royale'...
  max_participants integer not null default 32,
  entry_fee_cents integer not null default 0,
  prize_pool text,
  starts_at timestamptz not null,
  registration_deadline timestamptz not null,
  status tournament_status not null default 'upcoming',
  rules text,
  created_at timestamptz not null default now()
);

create table tournament_registrations (
  id uuid primary key default uuid_generate_v4(),
  tournament_id uuid not null references tournaments (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  team_name text,
  seed integer,
  final_rank integer,
  created_at timestamptz not null default now(),
  unique (tournament_id, user_id)
);

-- ----------------------------------------------------------------------------
-- SHOP: productos y pedidos
-- ----------------------------------------------------------------------------
create table products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  category text not null check (category in ('snack', 'drink', 'merch', 'gift_card', 'pack')),
  price_cents integer not null,
  image_url text,
  stock integer,
  is_active boolean not null default true,
  sort_order integer not null default 0
);

create table orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles (id) on delete set null,
  status order_status not null default 'pending',
  total_cents integer not null,
  payment_method payment_method not null,
  payment_status payment_status not null default 'pending',
  stripe_session_id text,
  paypal_order_id text,
  created_at timestamptz not null default now()
);

create table order_items (
  id uuid primary key default uuid_generate_v4(),
  order_id uuid not null references orders (id) on delete cascade,
  product_id uuid not null references products (id),
  quantity integer not null check (quantity > 0),
  unit_price_cents integer not null
);

-- ----------------------------------------------------------------------------
-- PAYMENTS (log genérico, incluye pagos de reservas y bonos)
-- ----------------------------------------------------------------------------
create table payments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles (id) on delete set null,
  order_id uuid references orders (id) on delete set null,
  reservation_id uuid references reservations (id) on delete set null,
  amount_cents integer not null,
  method payment_method not null,
  status payment_status not null default 'pending',
  provider_reference text,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- PROMOTIONS & ANNOUNCEMENTS (gestionadas desde el admin)
-- ----------------------------------------------------------------------------
create table promotions (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  code text unique,
  discount_percent integer check (discount_percent between 1 and 100),
  status promo_status not null default 'draft',
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now()
);

create table announcements (
  id uuid primary key default uuid_generate_v4(),
  author_id uuid references profiles (id) on delete set null,
  title text not null,
  body text not null,
  image_url text,
  is_pinned boolean not null default false,
  created_at timestamptz not null default now()
);

create table announcement_comments (
  id uuid primary key default uuid_generate_v4(),
  announcement_id uuid not null references announcements (id) on delete cascade,
  user_id uuid not null references profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- CONTACT MESSAGES
-- ----------------------------------------------------------------------------
create table contact_messages (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now(),
  handled boolean not null default false
);

-- ============================================================================
-- ROW LEVEL SECURITY
-- ============================================================================
alter table profiles enable row level security;
alter table reservations enable row level security;
alter table reward_transactions enable row level security;
alter table reward_redemptions enable row level security;
alter table tournament_registrations enable row level security;
alter table orders enable row level security;
alter table order_items enable row level security;
alter table payments enable row level security;
alter table announcement_comments enable row level security;
alter table contact_messages enable row level security;
alter table stations enable row level security;
alter table pricing_plans enable row level security;
alter table tournaments enable row level security;
alter table products enable row level security;
alter table announcements enable row level security;
alter table rewards_catalog enable row level security;
alter table weekly_challenges enable row level security;
alter table promotions enable row level security;

-- helper: is the current user an admin?
create or replace function is_admin() returns boolean as $$
  select exists (
    select 1 from profiles where id = auth.uid() and role = 'admin'
  );
$$ language sql security definer stable;

-- Public read for catalog-style tables
create policy "public read stations" on stations for select using (true);
create policy "public read pricing" on pricing_plans for select using (is_active = true or is_admin());
create policy "public read tournaments" on tournaments for select using (true);
create policy "public read products" on products for select using (is_active = true or is_admin());
create policy "public read announcements" on announcements for select using (true);
create policy "public read rewards catalog" on rewards_catalog for select using (is_active = true or is_admin());
create policy "public read challenges" on weekly_challenges for select using (true);
create policy "public read active promotions" on promotions for select using (status = 'active' or is_admin());

-- Admin-only writes on catalog tables
create policy "admin write stations" on stations for all using (is_admin()) with check (is_admin());
create policy "admin write pricing" on pricing_plans for all using (is_admin()) with check (is_admin());
create policy "admin write tournaments" on tournaments for all using (is_admin()) with check (is_admin());
create policy "admin write products" on products for all using (is_admin()) with check (is_admin());
create policy "admin write announcements" on announcements for all using (is_admin()) with check (is_admin());
create policy "admin write rewards catalog" on rewards_catalog for all using (is_admin()) with check (is_admin());
create policy "admin write challenges" on weekly_challenges for all using (is_admin()) with check (is_admin());
create policy "admin write promotions" on promotions for all using (is_admin()) with check (is_admin());

-- Profiles: own row, admins see all
create policy "read own profile" on profiles for select using (auth.uid() = id or is_admin());
create policy "update own profile" on profiles for update using (auth.uid() = id or is_admin());
create policy "insert own profile" on profiles for insert with check (auth.uid() = id);

-- Reservations: own rows, admins see/manage all
create policy "read own reservations" on reservations for select using (auth.uid() = user_id or is_admin());
create policy "create own reservations" on reservations for insert with check (auth.uid() = user_id);
create policy "update own reservations" on reservations for update using (auth.uid() = user_id or is_admin());
create policy "delete own reservations" on reservations for delete using (auth.uid() = user_id or is_admin());

-- Rewards: own rows read-only for members, admins full
create policy "read own reward tx" on reward_transactions for select using (auth.uid() = user_id or is_admin());
create policy "admin write reward tx" on reward_transactions for insert with check (is_admin() or auth.uid() = user_id);
create policy "read own redemptions" on reward_redemptions for select using (auth.uid() = user_id or is_admin());
create policy "create own redemptions" on reward_redemptions for insert with check (auth.uid() = user_id);
create policy "admin update redemptions" on reward_redemptions for update using (is_admin());

-- Tournament registrations
create policy "read own registrations" on tournament_registrations for select using (auth.uid() = user_id or is_admin());
create policy "create own registration" on tournament_registrations for insert with check (auth.uid() = user_id);
create policy "delete own registration" on tournament_registrations for delete using (auth.uid() = user_id or is_admin());

-- Orders & payments
create policy "read own orders" on orders for select using (auth.uid() = user_id or is_admin());
create policy "create own orders" on orders for insert with check (auth.uid() = user_id or user_id is null);
create policy "admin update orders" on orders for update using (is_admin());
create policy "read own order items" on order_items for select using (
  exists (select 1 from orders o where o.id = order_id and (o.user_id = auth.uid() or is_admin()))
);
create policy "create own order items" on order_items for insert with check (
  exists (select 1 from orders o where o.id = order_id and (o.user_id = auth.uid() or o.user_id is null))
);
create policy "read own payments" on payments for select using (auth.uid() = user_id or is_admin());

-- Community comments
create policy "read comments" on announcement_comments for select using (true);
create policy "create own comment" on announcement_comments for insert with check (auth.uid() = user_id);
create policy "delete own comment" on announcement_comments for delete using (auth.uid() = user_id or is_admin());

-- Contact messages: anyone can insert, only admin can read
create policy "anyone can send contact message" on contact_messages for insert with check (true);
create policy "admin reads contact messages" on contact_messages for select using (is_admin());

-- ============================================================================
-- TRIGGERS
-- ============================================================================

-- Crea automáticamente el perfil al registrarse un usuario
create or replace function handle_new_user() returns trigger as $$
begin
  insert into public.profiles (id, full_name, nickname, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', 'Gamer'),
    coalesce(new.raw_user_meta_data ->> 'nickname', 'gamer_' || substr(new.id::text, 1, 6)),
    new.raw_user_meta_data ->> 'phone'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure handle_new_user();

-- Actualiza puntos/XP/nivel tras cada transacción de recompensas
create or replace function apply_reward_transaction() returns trigger as $$
begin
  update profiles
  set
    points = points + new.points,
    xp = xp + new.xp,
    level = case
      when xp + new.xp >= 5000 then 'elite'
      when xp + new.xp >= 2000 then 'gold'
      when xp + new.xp >= 500 then 'silver'
      else 'bronze'
    end::gamer_level,
    updated_at = now()
  where id = new.user_id;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_reward_transaction
  after insert on reward_transactions
  for each row execute procedure apply_reward_transaction();

-- Al confirmar una reserva, otorga puntos y suma horas jugadas
create or replace function handle_reservation_confirmed() returns trigger as $$
begin
  if new.status = 'confirmed' and (old is null or old.status is distinct from 'confirmed') then
    update profiles
    set
      total_bookings = total_bookings + 1,
      hours_played = hours_played + (new.duration_minutes / 60.0)
    where id = new.user_id;

    insert into reward_transactions (user_id, points, xp, reason, reference_id)
    values (new.user_id, floor(new.duration_minutes / 60.0 * 10)::int, floor(new.duration_minutes / 60.0 * 25)::int, 'booking', new.id);
  end if;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_reservation_confirmed
  after insert or update on reservations
  for each row execute procedure handle_reservation_confirmed();

-- ============================================================================
-- SEED DATA (opcional, datos de ejemplo)
-- ============================================================================
insert into stations (zone, code, label, sort_order) values
  ('pro', 'PC-01', 'PC Pro 01', 1), ('pro', 'PC-02', 'PC Pro 02', 2), ('pro', 'PC-03', 'PC Pro 03', 3),
  ('pro', 'PC-04', 'PC Pro 04', 4), ('pro', 'PC-05', 'PC Pro 05', 5), ('pro', 'PC-06', 'PC Pro 06', 6),
  ('ps5', 'PS5-01', 'PS5 Zona 01', 1), ('ps5', 'PS5-02', 'PS5 Zona 02', 2), ('ps5', 'PS5-03', 'PS5 Zona 03', 3),
  ('racing', 'SIM-01', 'Simulador 01', 1), ('racing', 'SIM-02', 'Simulador 02', 2);

insert into pricing_plans (zone, name, kind, duration_minutes, price_cents, includes, is_featured, sort_order) values
  ('pro', '1 Hora', 'rate', 60, 400, null, false, 1),
  ('pro', '3 Horas', 'rate', 180, 900, 'Incluye bebida', true, 2),
  ('pro', '7 Horas', 'rate', 420, 1300, 'Incluye bebida', false, 3),
  ('pro', 'Día completo', 'rate', 720, 1800, 'Incluye bebida y snack', false, 4),
  ('pro', 'Bono Gamer', 'bonus', 120, 700, '2 horas', false, 5),
  ('pro', 'Bono Pro', 'bonus', 300, 1100, '5 horas', false, 6),
  ('pro', 'Bono Full', 'bonus', 1200, 3000, '20 horas', false, 7),
  ('pro', 'Bono VIP', 'bonus', 3000, 5000, '50 horas', false, 8),
  ('ps5', '1H (2 personas, 2 mandos)', 'rate', 60, 500, '2 personas / 2 mandos', false, 1),
  ('ps5', '1H solo (sin mando)', 'rate', 60, 300, 'Sin mando', false, 2),
  ('ps5', '3H hasta 4 personas', 'rate', 180, 1000, 'Incluye 4 mandos', true, 3),
  ('ps5', '5 Horas', 'rate', 300, 1200, null, false, 4),
  ('ps5', '10 Horas', 'rate', 600, 1500, null, false, 5),
  ('ps5', 'Bono Gamer', 'bonus', 120, 800, '2 horas', false, 6),
  ('ps5', 'Bono Pro', 'bonus', 420, 1400, '7 horas', false, 7),
  ('ps5', 'Bono Full', 'bonus', 1200, 2500, '20 horas', false, 8),
  ('ps5', 'Bono VIP', 'bonus', 3000, 5000, '50 horas', false, 9),
  ('racing', '15 minutos', 'rate', 15, 300, null, false, 1),
  ('racing', '30 minutos', 'rate', 30, 500, null, false, 2),
  ('racing', '1 Hora', 'rate', 60, 800, null, false, 3),
  ('racing', '3 Horas', 'rate', 180, 2000, null, false, 4),
  ('racing', 'Bono Driver', 'bonus', 300, 2500, '5 horas', false, 5),
  ('racing', 'Bono Profesional', 'bonus', 600, 4000, '10 horas', false, 6);

insert into rewards_catalog (title, description, cost_points, reward_type, icon) values
  ('1 hora gratis en Zona PRO', 'Canjea tus puntos por una hora de PC gaming.', 400, 'free_hour', 'gamepad'),
  ('30 min extra en Zona Racing', 'Tiempo extra en el simulador de conducción.', 300, 'racing_time', 'flag'),
  ('Sesión de PS5 (1h)', 'Una hora en la Zona PS5 para hasta 4 personas.', 450, 'ps5_session', 'playstation'),
  ('Bebida gratis', 'Cualquier refresco o bebida energética.', 100, 'drink', 'cup'),
  ('Snack gratis', 'Snack a elegir de la carta.', 120, 'snack', 'gift');

insert into products (name, description, category, price_cents, sort_order) values
  ('Refresco', 'Lata 33cl a elegir', 'drink', 200, 1),
  ('Bebida energética', 'Lata 50cl', 'drink', 300, 2),
  ('Snack salado', 'Patatas o similar', 'snack', 250, 3),
  ('Camiseta El Cubo Gaming', 'Merchandising oficial, varias tallas', 'merch', 1990, 4),
  ('Tarjeta regalo 20€', 'Válida para tiempo de juego o tienda', 'gift_card', 2000, 5),
  ('Pack Duo (2h Zona PRO + 2 bebidas)', 'Pack para jugar en pareja', 'pack', 1200, 6);

insert into tournaments (title, game, description, format, max_participants, entry_fee_cents, prize_pool, starts_at, registration_deadline, status) values
  ('Copa El Cubo · Valorant 5v5', 'valorant', 'Torneo por equipos, eliminación directa. ¡Trae a tu escuadra!', '5v5', 32, 500, '150€ + horas gratis', now() + interval '6 days', now() + interval '5 days', 'open'),
  ('Fortnite Solo Showdown', 'fortnite', 'Battle royale individual, la mayor puntuación se lleva el premio.', 'Battle Royale', 50, 300, '100€', now() + interval '10 days', now() + interval '9 days', 'open'),
  ('League of Legends · Clash Cubo', 'lol', 'Formato clásico 5v5 Summoner''s Rift.', '5v5', 40, 500, '150€', now() + interval '14 days', now() + interval '12 days', 'upcoming'),
  ('EA Sports FC · 1v1', 'eafc', 'Torneo individual de eliminación directa a partido único.', '1v1', 24, 200, '80€', now() + interval '4 days', now() + interval '3 days', 'open'),
  ('Call of Duty · Search & Destroy', 'cod', 'Modo competitivo por equipos de 4.', '4v4', 32, 400, '120€', now() + interval '18 days', now() + interval '16 days', 'upcoming'),
  ('Counter Strike 2 · Ribera League', 'cs2', 'Liga por equipos con fase de grupos y playoffs.', '5v5', 40, 500, '200€', now() + interval '21 days', now() + interval '19 days', 'upcoming');
