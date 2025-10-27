import { apiFetch } from "@/shared/api";
import { type Course } from ".";

export async function getCourses(): Promise<Course[]> {
  return await apiFetch<Course[]>("/courses");
}
