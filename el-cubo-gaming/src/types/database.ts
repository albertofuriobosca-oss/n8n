// Tipos de la base de datos Supabase. Reflejan supabase/schema.sql.
// Para regenerarlos automáticamente desde el proyecto real:
// `supabase gen types typescript --project-id <id> > src/types/database.ts`
//
// Nota: se usan `type` (alias de objeto) en vez de `interface` a propósito.
// El cliente tipado de supabase-js exige que Row/Insert/Update sean
// estructuralmente asignables a Record<string, unknown>, algo que un
// `interface` con propiedades nombradas no satisface por las reglas de
// TypeScript sobre índices de firma implícitos.

export type UserRole = 'member' | 'admin';
export type GamerLevel = 'bronze' | 'silver' | 'gold' | 'elite';
export type ZoneType = 'pro' | 'ps5' | 'racing';
export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';
export type PaymentMethod = 'stripe' | 'paypal' | 'bizum' | 'local' | 'points';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type OrderStatus = 'pending' | 'paid' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
export type TournamentStatus = 'upcoming' | 'open' | 'in_progress' | 'finished' | 'cancelled';
export type PromoStatus = 'draft' | 'active' | 'expired';

export type Profile = {
  id: string;
  full_name: string;
  nickname: string;
  phone: string | null;
  avatar_url: string | null;
  role: UserRole;
  level: GamerLevel;
  xp: number;
  points: number;
  hours_played: number;
  total_bookings: number;
  birthday: string | null;
  language: 'es' | 'va';
  client_code: string;
  created_at: string;
  updated_at: string;
};

export type Station = {
  id: string;
  zone: ZoneType;
  code: string;
  label: string;
  is_active: boolean;
  sort_order: number;
};

export type PricingPlan = {
  id: string;
  zone: ZoneType;
  name: string;
  kind: 'rate' | 'bonus';
  duration_minutes: number;
  price_cents: number;
  includes: string | null;
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
};

export type Reservation = {
  id: string;
  user_id: string;
  station_id: string;
  zone: ZoneType;
  starts_at: string;
  ends_at: string;
  duration_minutes: number;
  price_cents: number;
  points_used: number;
  status: ReservationStatus;
  notes: string | null;
  created_at: string;
};

export type RewardTransaction = {
  id: string;
  user_id: string;
  points: number;
  xp: number;
  reason: string;
  reference_id: string | null;
  created_at: string;
};

export type RewardCatalogItem = {
  id: string;
  title: string;
  description: string | null;
  cost_points: number;
  reward_type: string;
  is_active: boolean;
  stock: number | null;
  icon: string | null;
};

export type RewardRedemption = {
  id: string;
  user_id: string;
  reward_id: string;
  status: 'pending' | 'fulfilled' | 'cancelled';
  created_at: string;
};

export type WeeklyChallenge = {
  id: string;
  title: string;
  description: string;
  xp_reward: number;
  points_reward: number;
  starts_at: string;
  ends_at: string;
  is_active: boolean;
};

export type Tournament = {
  id: string;
  title: string;
  game: string;
  description: string | null;
  banner_url: string | null;
  format: string | null;
  max_participants: number;
  entry_fee_cents: number;
  prize_pool: string | null;
  starts_at: string;
  registration_deadline: string;
  status: TournamentStatus;
  rules: string | null;
  created_at: string;
};

export type TournamentRegistration = {
  id: string;
  tournament_id: string;
  user_id: string;
  team_name: string | null;
  seed: number | null;
  final_rank: number | null;
  created_at: string;
};

export type Product = {
  id: string;
  name: string;
  description: string | null;
  category: 'snack' | 'drink' | 'merch' | 'gift_card' | 'pack';
  price_cents: number;
  image_url: string | null;
  stock: number | null;
  is_active: boolean;
  sort_order: number;
};

export type Order = {
  id: string;
  user_id: string | null;
  status: OrderStatus;
  total_cents: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  stripe_session_id: string | null;
  paypal_order_id: string | null;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  unit_price_cents: number;
};

export type Promotion = {
  id: string;
  title: string;
  description: string | null;
  code: string | null;
  discount_percent: number | null;
  status: PromoStatus;
  starts_at: string | null;
  ends_at: string | null;
  created_at: string;
};

export type Announcement = {
  id: string;
  author_id: string | null;
  title: string;
  body: string;
  image_url: string | null;
  is_pinned: boolean;
  created_at: string;
};

export type AnnouncementComment = {
  id: string;
  announcement_id: string;
  user_id: string;
  body: string;
  created_at: string;
};

export type Payment = {
  id: string;
  user_id: string | null;
  order_id: string | null;
  reservation_id: string | null;
  amount_cents: number;
  method: PaymentMethod;
  status: PaymentStatus;
  provider_reference: string | null;
  created_at: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
  handled: boolean;
};

type TableDef<Row> = { Row: Row; Insert: Partial<Row>; Update: Partial<Row>; Relationships: [] };

export type Database = {
  public: {
    Tables: {
      profiles: TableDef<Profile>;
      stations: TableDef<Station>;
      pricing_plans: TableDef<PricingPlan>;
      reservations: TableDef<Reservation>;
      reward_transactions: TableDef<RewardTransaction>;
      rewards_catalog: TableDef<RewardCatalogItem>;
      reward_redemptions: TableDef<RewardRedemption>;
      weekly_challenges: TableDef<WeeklyChallenge>;
      tournaments: TableDef<Tournament>;
      tournament_registrations: TableDef<TournamentRegistration>;
      products: TableDef<Product>;
      orders: TableDef<Order>;
      order_items: TableDef<OrderItem>;
      promotions: TableDef<Promotion>;
      announcements: TableDef<Announcement>;
      announcement_comments: TableDef<AnnouncementComment>;
      payments: TableDef<Payment>;
      contact_messages: TableDef<ContactMessage>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
