import { apiFetch } from "@/lib/api";
import { type Course } from ".";

export async function getCourses(): Promise<Course[]> {
  return await apiFetch<Course[]>("/courses");
}
