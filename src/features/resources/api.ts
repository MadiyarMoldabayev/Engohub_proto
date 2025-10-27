import { apiFetch } from "@/lib/api";
import { type Resource } from ".";

export async function getResources(): Promise<Resource[]> {
  return await apiFetch<Resource[]>("/resources");
}
