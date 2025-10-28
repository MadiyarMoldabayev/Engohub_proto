import { apiFetch } from "@/lib/api";
import { type Publication } from ".";

export async function getPublications(): Promise<Publication[]> {
  return await apiFetch<Publication[]>("/publications");
}
