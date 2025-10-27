import { apiFetch } from "@/lib/api";
import { type Pricing } from ".";

export async function getPricing(): Promise<Pricing[]> {
  return await apiFetch<Pricing[]>("/pricing");
}
