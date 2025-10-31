import { Suspense } from "react";
import { getMasterClasses } from "@/features/masterClasses";
import TrainingsMasterClasses from "./TrainingsMasterClasses";
import TrainingsMasterClassesSkeleton from "./skeleton";

// export default function TrainingsMasterClassesSection() {
//   return (
//     <Suspense fallback={<TrainingsMasterClassesSkeleton />}>
//       <TrainingsMasterClassesWrapper />
//     </Suspense>
//   );
// }

export default async function TrainingsMasterClassesWrapper() {
  const masterСlasses = await getMasterClasses();
  return <TrainingsMasterClasses masterСlasses={masterСlasses} />;
}
