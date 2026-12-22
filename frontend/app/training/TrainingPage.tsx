import TrainingCtaSection from '@/app/training/TrainingCtaSection';
import TrainingPhasesSection from '@/app/training/TrainingPhasesSection';
import TrainingHeroSection from '@/app/training/TrainingHeroSection';

export default function TrainingPage(): React.JSX.Element {
  return (
    <>
      {/* ── Hero ── */}
      <TrainingHeroSection />

      {/* ── 3-Phase Overview ── */}
      <TrainingPhasesSection />

      {/* ── CTA ── */}
      <TrainingCtaSection />

      <style>{`
        @media (max-width: 700px) {
          .training-week-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
