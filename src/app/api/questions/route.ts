import { NextResponse } from "next/server";
import { API_URL } from "@/lib/config";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const res = await fetch(`${API_URL}/questions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Upstream API error:", errorText);
      return NextResponse.json(
        { error: "Upstream API error", details: errorText },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error in /api/questions:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
