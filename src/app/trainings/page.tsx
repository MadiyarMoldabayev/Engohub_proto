import { Metadata } from "next";
import { getCourses } from "@/features/courses";
import { getMasterClasses } from "@/features/masterClasses";
import TrainingsHero from "./components/TrainingsHero";
import TrainingsMasterClasses from "./components/TrainingsMasterClasses";
import TrainingsCourses from "./components/TrainingsCourses";
import TrainingsMentorship from "./components/TrainingsMentorship";
import TrainingsSuccess from "./components/TrainingsSuccess";
import TrainingsCorporate from "./components/TrainingsCorporate";

export const metadata: Metadata = {
  title: "Обучение и тренинги - NGO Consult Hub",
  description:
    "Профессиональные курсы и мастер-классы для НПО по финансам, управлению и цифровизации.",
};

export default async function TrainingsPage() {
  const [courses, masterСlasses] = await Promise.all([getCourses(), getMasterClasses()]);

  return (
    <div className="min-h-screen bg-white">
      <TrainingsHero />
      <TrainingsMasterClasses masterСlasses={masterСlasses} />
      <TrainingsCourses courses={courses} />
      <TrainingsMentorship />
      <TrainingsSuccess />
      <TrainingsCorporate />
    </div>
  );
}
