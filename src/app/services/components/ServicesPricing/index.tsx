import { Suspense } from "react";
import { getPricing } from "@/features/pricing";
import ServicesPricing from "./ServicesPricing";
import ServicesPricingSkeleton from "./skeleton";

// export default function ServicesPricingSection() {
//   return (
//     <Suspense fallback={<ServicesPricingSkeleton />}>
//       <ServicesPricingWrapper />
//     </Suspense>
//   );
// }

export default async function ServicesPricingWrapper() {
  const pricing = await getPricing();
  return <ServicesPricing pricing={pricing} />;
}
