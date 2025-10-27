import { apiFetch } from "@/shared/api";
import { type Service } from ".";

export async function getServices(): Promise<Service[]> {
  return await apiFetch<Service[]>("/services");
}
