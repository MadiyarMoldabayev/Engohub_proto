import { Metadata } from "next";
import { getProjects } from "@/features/projects/api";
import { getNews } from "@/features/news";
import { getPublications } from "@/features/publications";
import ProjectsHero from "./components/ProjectsHero";
import ProjectsList from "./components/ProjectsList";
import NewsList from "./components/NewsList";
import PublicationsList from "./components/PublicationsList";
import NewsletterSection from "./components/NewsletterSection";

export const metadata: Metadata = {
  title: "Проекты и новости - NGO Consult Hub",
  description:
    "Актуальные проекты, новости и публикации о развитии НПО в Казахстане и Центральной Азии.",
};

export default async function ProjectsPage() {
  const [projects, news, publications] = await Promise.all([
    getProjects(),
    getNews(),
    getPublications(),
  ]);

  return (
    <div className="min-h-screen bg-white">
      <ProjectsHero />
      <ProjectsList projects={projects} />
      <NewsList news={news} />
      <PublicationsList publications={publications} />
      <NewsletterSection />
    </div>
  );
}
