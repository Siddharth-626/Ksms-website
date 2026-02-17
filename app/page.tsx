import { CTASection } from '@/components/common/CTASection';
import { AchievementsSection } from '@/components/home/AchievementsSection';
import { GallerySection } from '@/components/home/GallerySection';
import { HeroSection } from '@/components/home/HeroSection';
import { MissionVisionSection } from '@/components/home/MissionVisionSection';
import { SportsSection } from '@/components/home/SportsSection';
import { StatsSection } from '@/components/home/StatsSection';
import { TeachersPreviewSection } from '@/components/home/TeachersPreviewSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AchievementsSection />
      <SportsSection />
      <TeachersPreviewSection />
      <MissionVisionSection />
      <TestimonialsSection />
      <GallerySection />
      <CTASection />
    </>
  );
}
