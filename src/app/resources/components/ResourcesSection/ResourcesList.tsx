"use client";

import ResourcesFilterPanel from "../ResourcesFilterPanel";
import NewsletterSection from "../NewsletterSection";
import type { Resource } from "@/features/resources";

interface Props {
  resources: Resource[];
  categories: string[];
  types: string[];
  formats: string[];
}

export default function ResourcesList({ resources, categories, types, formats }: Props) {
  return (
    <div className="min-h-screen bg-white">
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
