import { Suspense } from "react";
import { getTeamMembers } from "@/features/teamMembers";
import AboutTeam from "./AboutTeam";
import AboutTeamSkeleton from "./skeleton";

// export default function AboutTeamSection() {
//   return (
//     <Suspense fallback={<AboutTeamSkeleton />}>
//       <AboutTeamWrapper />
//     </Suspense>
//   );
// }

export default async function AboutTeamWrapper() {
  const team = await getTeamMembers();
  return <AboutTeam team={team} />;
}
