
import { Hero } from "@/components/HeroSection/Hero";
import { CtaFooter } from "@/components/HeroSection/CTAFooter";
import { Features } from "@/components/HeroSection/Features";
import { TileGrid } from "@/components/HeroSection/TileGrid";
export default function HomePage() {
  return (
    <div className="min-h-screen bg-hero-background text-black dark:text-white">

      <main>
        <Hero />
        <TileGrid />
        <Features />
      </main>
      <CtaFooter />
    </div>
  );
}