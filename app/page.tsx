import BenefitsGallerySection from "@/components/BenefitsGallerySection";
import CtaSection from "@/components/CtaSection";
import HeroSection from "@/components/HeroSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import IntroVideoSection from "@/components/IntroVideoSection";
import SiteFooter from "@/components/SiteFooter";
import TestimonialsSection from "@/components/TestimonialsSection";
import UpcomingClassesSection from "@/components/UpcomingClassesSection";

export default function Home() {
  return (
    <main className="flex-1 bg-zinc-100">
      <HeroSection />
      <IntroVideoSection />
      <UpcomingClassesSection />
      <BenefitsGallerySection />
      <TestimonialsSection />
      <HowItWorksSection />
      <CtaSection />
      <SiteFooter />
    </main>
  );
}
