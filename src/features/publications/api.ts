import { apiFetch } from "@/shared/api";
import { type Publication } from ".";

export async function getPublications(): Promise<Publication[]> {
  return await apiFetch<Publication[]>("/publications");
}
