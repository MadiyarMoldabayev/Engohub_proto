import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import WhyUsSection from "./components/WhyUsSection";
import FeaturesSection from "./components/FeaturesSection";
import ResourcesSection from "./components/ResourcesSection";
import NewsletterSection from "./components/NewsletterSection";
import CTASection from "./components/CTASection";
import { getPricing } from "@/features/pricing";
import { getResources } from "@/features/resources";

export default async function Home() {
  const [pricingRes, resourcesRes] = await Promise.all([getPricing(), getResources()]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection services={pricingRes} />
      <WhyUsSection />
      <FeaturesSection />
      <ResourcesSection resources={resourcesRes} />
      <NewsletterSection />
      <CTASection />
    </>
  );
}
