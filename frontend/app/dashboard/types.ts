import type { JsonValue } from '@/lib/readJsonBody';

export type ClientRow = {
  first_name: string;
  last_name: string | null;
  current_offering_id: string | null;
  current_nutrition_plan_id: string | null;
};

export type HealthMetricRow = {
  id: string;
  recorded_date: string;
  weight: number | null;
  body_fat_percent: number | null;
  testosterone_level: number | null;
  blood_oxygenation: number | null;
  macros: JsonValue | null;
  endurance: JsonValue | null;
  dietary_restrictions: string | null;
  one_rep_max: JsonValue | null;
};

export type PaymentRow = {
  id: string;
  payment_date: string;
  amount_cents: number;
  note: string | null;
};
