import { apiFetch } from "@/shared/api";
import { type Pricing } from ".";

export async function getPricing(): Promise<Pricing[]> {
  return await apiFetch<Pricing[]>("/pricing");
}
