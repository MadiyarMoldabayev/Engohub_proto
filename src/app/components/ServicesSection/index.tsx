import { Suspense } from "react";
import { getPricing } from "@/features/pricing";
import ServicesSection from "./ServicesSection";
import ServicesSectionSkeleton from "./skeleton";

// export default function ServicesSectionWrapper() {
//   return (
//     <Suspense fallback={<ServicesSectionSkeleton />}>
//       <ServicesSectionContent />
//     </Suspense>
//   );
// }

export default async function ServicesSectionContent() {
  const services = await getPricing();
  return <ServicesSection services={services} />;
}
