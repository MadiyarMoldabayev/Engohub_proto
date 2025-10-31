import { apiFetch } from "@/lib/api";
import { type Service } from ".";

export async function getServices(): Promise<Service[]> {
  return await apiFetch<Service[]>("/services");
}
