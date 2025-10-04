import { NextResponse } from "next/server";
import bible from "@/data/bible.json";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  if (!q) return NextResponse.json({ results: [] });

  const terms = q.split(/\s+/).filter(Boolean);

  const results = (bible as Array<{ ref: string; text: string; version: string }>).
    map((v, index) => ({ ...v, id: index }))
    .filter((v) => terms.every((t) => v.text.toLowerCase().includes(t) || v.ref.toLowerCase().includes(t)))
    .slice(0, 25);

  return NextResponse.json({ results });
}
