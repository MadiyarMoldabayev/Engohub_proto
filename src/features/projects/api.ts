import { apiFetch } from "@/shared/api";
import { type Project } from ".";

export async function getProjects(): Promise<Project[]> {
  return await apiFetch<Project[]>("/projects");
}
