import { apiFetch } from "@/lib/api";
import { type News } from ".";

export async function getNews(): Promise<News[]> {
  return await apiFetch<News[]>("/news");
}
