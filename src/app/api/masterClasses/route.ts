import { fetchFromAPI } from "@/lib/utils";

export async function GET() {
  return fetchFromAPI("masterClasses");
}
