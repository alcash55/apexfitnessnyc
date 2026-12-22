import { pageMetadata } from '@/lib/metadata';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getSessionClaims, isAdminClaims } from '@/lib/auth';
import InviteForm from './invite-form';
import RevokeButton from './revoke-button';
import PurgeForm from './purge-form';
import ClientSummary from './ClientSummary';
import OfferingHistorySection from './OfferingHistorySection';
import NutritionHistorySection from './NutritionHistorySection';
import TrainingPaymentsSection from './TrainingPaymentsSection';
import HealthMetricsSection from './HealthMetricsSection';
import { loadClientDetail } from './loadClientDetail';

export const metadata = pageMetadata({
  title: 'Client Details | ApexFitnessNYC',
  description: 'Review and manage an APEX client profile, programs, and account access.',
  privatePage: true,
});

export const dynamic = 'force-dynamic';

/**
 * Admin client detail. Same independent admin re-check as app/admin/page.tsx
 * — middleware.ts hides /admin/* by rule, but every page under this scope
 * re-verifies before rendering, per the "defense in depth" requirement.
 */
export default async function AdminClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<React.JSX.Element> {
  const claims = await getSessionClaims();
  if (!isAdminClaims(claims)) notFound();

  const { id } = await params;
  const { client, healthMetrics, trainingPayments, offerings, nutritionPlans } =
    await loadClientDetail(id);
  if (!client) notFound();

  return (
    <div className="section" style={{ minHeight: 'calc(100vh - 72px)' }}>
      <div className="section-inner">
        <Link
          href="/admin"
          className="inline-block text-gold font-condensed text-[0.85rem] tracking-[0.1em] uppercase mb-8 [&:hover]:opacity-[0.8]"
        >
          <ArrowLeft size={16} className="inline-block align-middle" aria-hidden="true" /> All
          Clients
        </Link>
        <div className="section-label">Admin</div>
        <h2 className="section-h2">
          {client.first_name} {client.last_name}
        </h2>

        <ClientSummary client={client} />

        <div className="flex flex-wrap gap-8 items-start mb-14">
          {!client.auth_user_id && <InviteForm clientId={client.id} initialEmail={client.email} />}
          {client.auth_user_id && <RevokeButton clientId={client.id} />}
          <PurgeForm clientId={client.id} />
        </div>

        <OfferingHistorySection offerings={offerings} />
        <NutritionHistorySection nutritionPlans={nutritionPlans} />
        <TrainingPaymentsSection payments={trainingPayments} />
        <HealthMetricsSection metrics={healthMetrics} />
      </div>
    </div>
  );
}
