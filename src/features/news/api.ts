import { apiFetch } from "@/shared/api";
import { type News } from ".";

export async function getNews(): Promise<News[]> {
  return await apiFetch<News[]>("/news");
}
