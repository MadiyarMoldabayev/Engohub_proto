import { Suspense } from "react";
import { getServices } from "@/features/services";
import ServicesList from "./ServicesList";
import ServicesListSkeleton from "./skeleton";

// export default function ServicesListSection() {
//   return (
//     <Suspense fallback={<ServicesListSkeleton />}>
//       <ServicesListWrapper />
//     </Suspense>
//   );
// }

export default async function ServicesListWrapper() {
  const services = await getServices();
  return <ServicesList services={services} />;
}
