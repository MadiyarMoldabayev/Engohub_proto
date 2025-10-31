import { Metadata } from "next";
import TrainingsHero from "./components/TrainingsHero";
import TrainingsMasterClassesSection from "./components/TrainingsMasterClasses";
import TrainingsCoursesSection from "./components/TrainingsCourses";
import TrainingsMentorship from "./components/TrainingsMentorship";
import TrainingsSuccess from "./components/TrainingsSuccess";
import TrainingsCorporate from "./components/TrainingsCorporate";

export const metadata: Metadata = {
  title: "Обучение и тренинги - NGO Consult Hub",
  description:
    "Профессиональные курсы и мастер-классы для НПО по финансам, управлению и цифровизации.",
};

export default function TrainingsPage() {
  return (
    <div className="min-h-screen bg-white">
      <TrainingsHero />
      <TrainingsMasterClassesSection />
      <TrainingsCoursesSection />
      <TrainingsMentorship />
      <TrainingsSuccess />
      <TrainingsCorporate />
    </div>
  );
}
