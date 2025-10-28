import { apiFetch } from "@/lib/api";
import { type MasterClass } from ".";

export async function getMasterClasses(): Promise<MasterClass[]> {
  return await apiFetch<MasterClass[]>("/masterClasses");
}
