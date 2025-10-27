import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { TransformationsSection } from "@/components/transformations-section";
import { ProductsSection } from "@/components/products-section";
import { PricingSection } from "@/components/pricing-section";
import { AppSection } from "@/components/app-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ServicesSection />
      <TransformationsSection />
      <ProductsSection />
      <PricingSection />
      <AppSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
