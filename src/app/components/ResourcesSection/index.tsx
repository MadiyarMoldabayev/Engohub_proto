import { Suspense } from "react";
import { getResources } from "@/features/resources/api";
import ResourcesSection from "./ResourcesSection";
import ResourcesSectionSkeleton from "./skeleton";

// export default function ResourcesSectionWrapper() {
//   return (
//     <Suspense fallback={<ResourcesSectionSkeleton />}>
//       <ResourcesSectionContent />
//     </Suspense>
//   );
// }

export default async function ResourcesSectionContent() {
  const resources = await getResources();
  return <ResourcesSection resources={resources} />;
}
