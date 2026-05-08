import { Header } from "@/components/header";
import { HeroSection } from "@/components/sections/hero-section";
import { PhilosophySection } from "@/components/sections/philosophy-section";
import { SpecialsSection } from "@/components/sections/specials-section";
import { FoodDealsSection } from "@/components/sections/food-deals-section";
import { TechnologySection } from "@/components/sections/technology-section";
import { DrinksVibesSection } from "@/components/sections/drinks-vibes-section";
import { HiddenGemsSection } from "@/components/sections/hidden-gems-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { CollectionSection } from "@/components/sections/collection-section";
import { EditorialSection } from "@/components/sections/editorial-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { FooterSection } from "@/components/sections/footer-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <PhilosophySection />
      <SpecialsSection />
      <FoodDealsSection />
      <TechnologySection />
      <DrinksVibesSection />
      <HiddenGemsSection />
      <GallerySection />
      <CollectionSection />
      <EditorialSection />
      <TestimonialsSection />
      <FooterSection />
    </main>
  );
}
