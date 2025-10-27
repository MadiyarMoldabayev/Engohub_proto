import { apiFetch } from "@/shared/api";
import { type Resource } from ".";

export async function getResources(): Promise<Resource[]> {
  return await apiFetch<Resource[]>("/resources");
}
