import { apiFetchClient } from "@/lib/api";
import { type FAQ } from ".";

export async function getFAQ(): Promise<FAQ[]> {
  return await apiFetchClient<FAQ[]>("/faq");
}
