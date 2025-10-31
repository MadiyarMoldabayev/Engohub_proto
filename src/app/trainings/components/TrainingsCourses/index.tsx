import { Suspense } from "react";
import { getCourses } from "@/features/courses";
import TrainingsCourses from "./TrainingsCourses";
import TrainingsCoursesSkeleton from "./skeleton";

// export default function TrainingsCoursesSection() {
//   return (
//     <Suspense fallback={<TrainingsCoursesSkeleton />}>
//       <TrainingsCoursesWrapper />
//     </Suspense>
//   );
// }

export default async function TrainingsCoursesWrapper() {
  const courses = await getCourses();
  return <TrainingsCourses courses={courses} />;
}
