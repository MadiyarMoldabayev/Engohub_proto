import { API_URL } from "./config";

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.error(`API error: ${res.status} ${res.statusText}`);
      return [] as unknown as T;
    }

    return (await res.json()) as T;
  } catch (error) {
    console.error("apiFetch failed:", error);
    return [] as unknown as T;
  }
}

export async function apiFetchClient<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  try {
    const res = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`API error: ${res.status} ${res.statusText}`);
      return [] as unknown as T;
    }

    return (await res.json()) as T;
  } catch (error) {
    console.error("apiFetchClient failed:", error);
    return [] as unknown as T;
  }
}
