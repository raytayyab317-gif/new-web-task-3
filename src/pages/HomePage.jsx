import CoursesSection from '../views/home/CoursesSection';
import FaqSection from '../views/home/FaqSection';
import HeroSection from '../views/home/HeroSection';
import HighlightsSection from '../views/home/HighlightsSection';
import NewsletterSection from '../views/home/NewsletterSection';
import StatsSection from '../views/home/StatsSection';
import TestimonialsSection from '../views/home/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CoursesSection />
      <HighlightsSection />
      <StatsSection />
      <TestimonialsSection />
      <FaqSection />
      <NewsletterSection />
    </>
  );
}
