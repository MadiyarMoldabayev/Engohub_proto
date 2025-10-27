import { Metadata } from "next";
import { getServices } from "@/features/services/api";
import { getPricing } from "@/features/pricing";
import ServicesHero from "./components/ServicesHero";
import ServicesCalculator from "./components/ServicesCalculator";
import ServicesPricing from "./components/ServicesPricing";
import ServicesList from "./components/ServicesList";

export const metadata: Metadata = {
  title: "Услуги - NGO Consult Hub",
  description: "Комплексные решения для НПО: от базового учёта до полной цифровизации.",
};

export default async function ServicesPage() {
  const [pricing, services] = await Promise.all([getPricing(), getServices()]);

  return (
    <div className="min-h-screen bg-white">
      <ServicesHero />
      <ServicesCalculator />
      <ServicesPricing pricing={pricing} />
      <ServicesList services={services} />
    </div>
  );
}
