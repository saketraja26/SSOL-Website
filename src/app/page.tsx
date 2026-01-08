import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import IncinerationSection from '@/components/IncinerationSection';
import ProductGrid from '@/components/ProductGrid';
import EnvironmentalSection from '@/components/EnvironmentalSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-cream-bg">
      <Navigation />
      <HeroSection />
      <IncinerationSection />
      <ProductGrid />
      <EnvironmentalSection />
    </main>
  );
}