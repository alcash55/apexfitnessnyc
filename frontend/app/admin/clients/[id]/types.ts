import type { NameRelation } from '@/lib/relationName';

export interface Client {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  address: string | null;
  created_at: string;
  auth_user_id: string | null;
}

export interface HealthMetric {
  id: string;
  recorded_date: string;
  weight: number | null;
  body_fat_percent: number | null;
  testosterone_level: number | null;
  blood_oxygenation: number | null;
  dietary_restrictions: string | null;
}

export interface Payment {
  id: string;
  payment_date: string;
  amount_cents: number;
  note: string | null;
}

export interface OfferingHistory {
  id: string;
  start_date: string;
  end_date: string | null;
  offerings: NameRelation;
}

export interface NutritionHistory {
  id: string;
  start_date: string;
  end_date: string | null;
  nutrition_plans: NameRelation;
}
