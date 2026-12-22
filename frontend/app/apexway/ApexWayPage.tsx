'use client';

import ApexWayCtaSection from '@/app/apexway/ApexWayCtaSection';
import ApexWayDashboardSection from '@/app/apexway/ApexWayDashboardSection';
import ApexWayPhilosophySection from '@/app/apexway/ApexWayPhilosophySection';
import ApexWayCredentialsSection from '@/app/apexway/ApexWayCredentialsSection';
import ApexWayHeroSection from '@/app/apexway/ApexWayHeroSection';

export default function ApexWayPage(): React.JSX.Element {
  return (
    <>
      {/* ── Hero ───────────────────────────────────── */}
      <ApexWayHeroSection />

      {/* ── Credentials ────────────────────────────── */}
      <ApexWayCredentialsSection />

      {/* ── Philosophy ─────────────────────────────── */}
      <ApexWayPhilosophySection />

      {/* ── Agentic AI Training Dashboard ──────────── */}
      <ApexWayDashboardSection />

      {/* ── CTA ────────────────────────────────────── */}
      <ApexWayCtaSection />

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (max-width: 900px) {
          .about-hero-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .about-story-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
