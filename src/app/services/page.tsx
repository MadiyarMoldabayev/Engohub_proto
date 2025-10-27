import { Metadata } from "next";
import ServicesHero from "./components/ServicesHero";
import ServicesCalculator from "./components/ServicesCalculator";
import ServicesPricingSection from "./components/ServicesPricing";
import ServicesListSection from "./components/ServicesList";

export const metadata: Metadata = {
  title: "Услуги - NGO Consult Hub",
  description: "Комплексные решения для НПО: от базового учёта до полной цифровизации.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <ServicesHero />
      <ServicesCalculator />
      <ServicesPricingSection />
      <ServicesListSection />
    </div>
  );
}
