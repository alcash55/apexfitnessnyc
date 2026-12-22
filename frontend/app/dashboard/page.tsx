import { pageMetadata } from '@/lib/metadata';
import { getSessionClaims } from '@/lib/auth';
import { getDb } from '@/lib/getDb';
import HealthMetricsSection from './HealthMetricsSection';
import { loadDashboardData } from './loadDashboardData';
import NutritionSection from './NutritionSection';
import PaymentsSection from './PaymentsSection';
import ProgramSection from './ProgramSection';
import type { ClientRow } from './types';
import UnlinkedNotice from './UnlinkedNotice';

export const metadata = pageMetadata({
  title: 'Dashboard | ApexFitnessNYC',
  description: 'View your APEX training program, nutrition plan, and progress.',
  path: '/dashboard',
  privatePage: true,
});

/**
 * Client dashboard — a server component. Everything here is fetched with
 * the service-role client (getDb()), scoped manually to the signed-in
 * client's own id, since every table has RLS-enabled-with-zero-policies by
 * design (see frontend/lib/getDb.ts).
 */
export default async function DashboardPage(): Promise<React.JSX.Element> {
  const claims = await getSessionClaims();

  // middleware.ts already gates /dashboard to authenticated users, so this
  // is a defensive fallback, not the primary guard.
  if (!claims) {
    return <UnlinkedNotice message="You need to be signed in to view your dashboard." />;
  }

  if (!claims.client_id) {
    return (
      <UnlinkedNotice message="Your account isn't linked to a client profile yet. Contact your trainer to get set up." />
    );
  }

  const { data: client } = await getDb()
    .from('clients')
    .select('first_name, last_name, current_offering_id, current_nutrition_plan_id')
    .eq('id', claims.client_id)
    .maybeSingle<ClientRow>();

  if (!client) {
    return (
      <UnlinkedNotice message="We couldn't find your client profile. Contact your trainer to get this sorted out." />
    );
  }

  const { offeringName, nutritionPlanName, metrics, payments } = await loadDashboardData(
    claims.client_id,
    client,
  );

  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner" style={{ maxWidth: 960 }}>
        <div className="section-label">Members</div>
        <h2 id="dashboard" className="section-h2">
          Welcome back, {client.first_name}
        </h2>
        <p className="section-sub">
          Here&apos;s where your program, nutrition plan, health metrics, and payment history live.
        </p>

        <ProgramSection
          offeringName={offeringName}
          hasOffering={Boolean(client.current_offering_id)}
        />
        <NutritionSection nutritionPlanName={nutritionPlanName} />
        <HealthMetricsSection metrics={metrics} />
        <PaymentsSection payments={payments} />
      </div>
    </div>
  );
}
