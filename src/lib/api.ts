const PRIMARY_API_URL = process.env.NEXT_PUBLIC_API_URL!;
const FALLBACK_API_URL = process.env.NEXT_PUBLIC_FALLBACK_URL!;

async function tryFetch<T>(baseUrl: string, endpoint: string, options: RequestInit): Promise<T> {
  const res = await fetch(`${baseUrl}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errorText}`);
  }

  return (await res.json()) as T;
}

export async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  try {
    return await tryFetch<T>(PRIMARY_API_URL, endpoint, options);
  } catch (err) {
    console.log(`[WARN] Primary API (${PRIMARY_API_URL}) failed, trying fallback...`);
    return await tryFetch<T>(FALLBACK_API_URL, endpoint, options);
  }
}
