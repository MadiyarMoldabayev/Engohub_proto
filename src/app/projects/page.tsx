import { Metadata } from "next";
import ProjectsHero from "./components/ProjectsHero";
import ProjectsSection from "./components/ProjectsList";
import NewsSection from "./components/NewsList";
import PublicationsSection from "./components/PublicationsList";
import NewsletterSection from "./components/NewsletterSection";

export const metadata: Metadata = {
  title: "Проекты и новости - NGO Consult Hub",
  description:
    "Актуальные проекты, новости и публикации о развитии НПО в Казахстане и Центральной Азии.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white">
      <ProjectsHero />
      <ProjectsSection />
      <NewsSection />
      <PublicationsSection />
      <NewsletterSection />
    </div>
  );
}
