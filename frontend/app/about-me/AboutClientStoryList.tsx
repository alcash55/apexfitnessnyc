import AboutClientStoryBeta from '@/app/about-me/AboutClientStoryBeta';
import AboutClientStoryAlpha from '@/app/about-me/AboutClientStoryAlpha';
export default function AboutClientStoryList(): React.JSX.Element {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem',
      }}
    >
      <AboutClientStoryAlpha />

      <AboutClientStoryBeta />
    </div>
  );
}
