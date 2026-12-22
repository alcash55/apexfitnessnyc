import { cardStyle } from './dashboardStyles';
import EmptyState from './EmptyState';
import SectionHeading from './SectionHeading';

export default function NutritionSection({
  nutritionPlanName,
}: {
  nutritionPlanName: string | null;
}): React.JSX.Element {
  return (
    <section style={{ marginTop: '2.5rem' }}>
      <SectionHeading label="Nutrition" title="Current Nutrition Plan" />
      <div style={cardStyle}>
        {nutritionPlanName ? (
          <p style={{ color: 'var(--cream)', fontSize: '1.1rem' }}>{nutritionPlanName}</p>
        ) : (
          <EmptyState text="No nutrition plan assigned yet." />
        )}
      </div>
    </section>
  );
}
