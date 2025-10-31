import { Suspense } from "react";
import { getResources } from "@/features/resources/api";
import ResourcesList from "./ResourcesList";
import ResourcesListSkeleton from "./skeleton";
import ResourcesHero from "../ResourcesHero";

// export default function ResourcesSectionWrapper() {
//   return (
//     <Suspense
//       fallback={
//         <>
//           <ResourcesHero />
//           <ResourcesListSkeleton />
//         </>
//       }
//     >
//       <ResourcesSectionContent />
//     </Suspense>
//   );
// }

export default async function ResourcesSectionContent() {
  const resources = await getResources();

  const categories = ["Все", ...Array.from(new Set(resources.map(r => r.category)))];
  const types = ["Все", ...Array.from(new Set(resources.map(r => r.type)))];
  const formats = ["Все", ...Array.from(new Set(resources.map(r => r.format)))];

  return (
    <>
      <ResourcesHero />

      <ResourcesList
        resources={resources}
        categories={categories}
        types={types}
        formats={formats}
      />
    </>
  );
}
