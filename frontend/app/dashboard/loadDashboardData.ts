import { getDb } from '@/lib/getDb';
import type { ClientRow, HealthMetricRow, PaymentRow } from './types';

type DashboardData = {
  offeringName: string | null;
  nutritionPlanName: string | null;
  metrics: HealthMetricRow[];
  payments: PaymentRow[];
};

type NamedRow = { name: string };
type NamedResult = { data: NamedRow | null };

/** Looks up a name by id, or resolves to an empty result when the client has none. */
async function lookupName(
  table: 'offerings' | 'nutrition_plans',
  id: string | null,
): Promise<NamedResult> {
  if (!id) return { data: null };
  return getDb().from(table).select('name').eq('id', id).maybeSingle<NamedRow>();
}

/**
 * Everything the dashboard shows beyond the client row. Fetched with the
 * service-role client and scoped manually to `clientId`.
 */
export async function loadDashboardData(
  clientId: string,
  client: ClientRow,
): Promise<DashboardData> {
  const db = getDb();

  const [offeringResult, nutritionPlanResult, metricsResult, paymentsResult] = await Promise.all([
    lookupName('offerings', client.current_offering_id),
    lookupName('nutrition_plans', client.current_nutrition_plan_id),
    db
      .from('health_metrics')
      .select(
        'id, recorded_date, weight, body_fat_percent, testosterone_level, blood_oxygenation, macros, endurance, dietary_restrictions, one_rep_max',
      )
      .eq('client_id', clientId)
      .order('recorded_date', { ascending: false })
      .limit(8)
      .returns<HealthMetricRow[]>(),
    db
      .from('training_payments')
      .select('id, payment_date, amount_cents, note')
      .eq('client_id', clientId)
      .order('payment_date', { ascending: false })
      .returns<PaymentRow[]>(),
  ]);

  return {
    offeringName: offeringResult.data?.name ?? null,
    nutritionPlanName: nutritionPlanResult.data?.name ?? null,
    metrics: metricsResult.data ?? [],
    payments: paymentsResult.data ?? [],
  };
}
