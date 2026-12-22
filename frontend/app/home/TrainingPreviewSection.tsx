import type { Dispatch, SetStateAction } from 'react';
import TrainingTabs from '@/app/home/TrainingTabs';

export default function TrainingPreviewSection({
  activeMonth,
  setActiveMonth,
}: {
  activeMonth: number;
  setActiveMonth: Dispatch<SetStateAction<number>>;
}): React.JSX.Element {
  return (
    <section className="section">
      <div className="section-inner">
        <div className="section-label">Training Program</div>
        <h2 id="training-preview" className="section-h2">
          Built For Your Body.
          <br />
          Not a 25-Year-Old&apos;s.
        </h2>
        <p className="section-sub" style={{ marginBottom: '3rem' }}>
          APEX workouts protect joints, maximize testosterone-boosting compound movements, and scale
          with your recovery capacity. Every exercise is video-guided and coach-reviewed.
        </p>
        <TrainingTabs activeMonth={activeMonth} setActiveMonth={setActiveMonth} />
      </div>
    </section>
  );
}
