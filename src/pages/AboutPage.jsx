import AboutHero from '../views/about/AboutHero';
import GoalsSection from '../views/about/GoalsSection';
import ImpactCtaSection from '../views/about/ImpactCtaSection';
import StoryMissionSection from '../views/about/StoryMissionSection';
import TeamSection from '../views/about/TeamSection';

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <StoryMissionSection />
      <GoalsSection />
      <TeamSection />
      <ImpactCtaSection />
    </>
  );
}
