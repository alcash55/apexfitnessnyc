import AboutTrainingLogicSection from '@/app/about-me/AboutTrainingLogicSection';
import AboutClientStoriesSection from '@/app/about-me/AboutClientStoriesSection';
import AboutTimelineSection from '@/app/about-me/AboutTimelineSection';
import AboutHeroSection from '@/app/about-me/AboutHeroSection';

export default function AboutMePage(): React.JSX.Element {
  return (
    <>
      <AboutHeroSection />

      <AboutTimelineSection />

      <AboutClientStoriesSection />

      <AboutTrainingLogicSection />

      <style>{`
        @media (max-width: 900px) {
          .about-me-hero {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
