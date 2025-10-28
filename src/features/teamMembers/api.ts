import { apiFetch } from "@/lib/api";
import { type TeamMember } from ".";

export async function getTeamMembers(): Promise<TeamMember[]> {
  return await apiFetch<TeamMember[]>("/teamMembers");
}
