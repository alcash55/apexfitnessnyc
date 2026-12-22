import AboutHeroPortrait from '@/app/about-me/AboutHeroPortrait';
import AboutHeroCopy from '@/app/about-me/AboutHeroCopy';
export default function AboutHeroSection(): React.JSX.Element {
  return (
    <section
      className="section"
      style={{ minHeight: 'calc(100vh - 72px)', display: 'flex', alignItems: 'center' }}
    >
      <div
        className="section-inner about-me-hero"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '4rem',
          alignItems: 'center',
        }}
      >
        <AboutHeroCopy />

        <AboutHeroPortrait />
      </div>
    </section>
  );
}
