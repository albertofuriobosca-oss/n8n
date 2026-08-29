import { Hero } from '@/components/home/Hero';
import { FeaturesGrid } from '@/components/home/FeaturesGrid';
import { PricingPreview } from '@/components/home/PricingPreview';
import { TournamentsTeaser, RewardsTeaser, FinalCta } from '@/components/home/HomeExtras';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesGrid />
      <PricingPreview />
      <TournamentsTeaser />
      <RewardsTeaser />
      <FinalCta />
    </>
  );
}
