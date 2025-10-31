import { Suspense } from "react";
import { getPublications } from "@/features/publications";
import PublicationsList from "./PublicationsList";
import PublicationsListSkeleton from "./skeleton";

// export default function PublicationsSection() {
//   return (
//     <Suspense fallback={<PublicationsListSkeleton />}>
//       <PublicationsListWrapper />
//     </Suspense>
//   );
// }

export default async function PublicationsListWrapper() {
  const publications = await getPublications();
  return <PublicationsList publications={publications} />;
}
