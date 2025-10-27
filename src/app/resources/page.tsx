import { getResources } from "@/features/resources/api";
import ResourcesHero from "./components/ResourcesHero";
import ResourcesFilterPanel from "./components/ResourcesFilterPanel";
import NewsletterSection from "./components/NewsletterSection";

export default async function ResourcesPage() {
  const [resources] = await Promise.all([getResources()]);

  const categories = ["Все", ...Array.from(new Set(resources.map(r => r.category)))];
  const types = ["Все", ...Array.from(new Set(resources.map(r => r.type)))];
  const formats = ["Все", ...Array.from(new Set(resources.map(r => r.format)))];

  return (
    <div className="min-h-screen bg-white">
      <ResourcesHero />

      <ResourcesFilterPanel
        resources={resources}
        categories={categories}
        types={types}
        formats={formats}
      />

      <NewsletterSection />
    </div>
  );
}
