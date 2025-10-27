import { apiFetch } from "@/shared/api";
import { type MasterClass } from ".";

export async function getMasterClasses(): Promise<MasterClass[]> {
  return await apiFetch<MasterClass[]>("/masterClasses");
}
