import { getDb } from '@/lib/getDb';
import type { Client, HealthMetric, NutritionHistory, OfferingHistory, Payment } from './types';

export interface ClientDetail {
  client: Client | null;
  healthMetrics: HealthMetric[];
  trainingPayments: Payment[];
  offerings: OfferingHistory[];
  nutritionPlans: NutritionHistory[];
}

export async function loadClientDetail(id: string): Promise<ClientDetail> {
  const db = getDb();

  const [clientRes, metricsRes, paymentsRes, offeringRes, nutritionRes] = await Promise.all([
    db
      .from('clients')
      .select('id,first_name,last_name,email,phone,address,created_at,auth_user_id')
      .eq('id', id)
      .maybeSingle<Client>(),
    db
      .from('health_metrics')
      .select(
        'id,recorded_date,weight,body_fat_percent,testosterone_level,blood_oxygenation,dietary_restrictions',
      )
      .eq('client_id', id)
      .order('recorded_date', { ascending: false }),
    db
      .from('training_payments')
      .select('id,payment_date,amount_cents,note')
      .eq('client_id', id)
      .order('payment_date', { ascending: false }),
    db
      .from('client_offerings')
      .select('id,start_date,end_date,offerings(name)')
      .eq('client_id', id)
      .order('start_date', { ascending: false }),
    db
      .from('client_nutrition_plans')
      .select('id,start_date,end_date,nutrition_plans(name)')
      .eq('client_id', id)
      .order('start_date', { ascending: false }),
  ]);

  return {
    client: clientRes.data,
    healthMetrics: metricsRes.data ?? [],
    trainingPayments: paymentsRes.data ?? [],
    offerings: offeringRes.data ?? [],
    nutritionPlans: nutritionRes.data ?? [],
  };
}
