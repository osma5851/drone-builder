import { NextResponse } from "next/server";
import { SEED_PARTS } from "@/lib/seed-parts";

export async function GET() {
  const parts = SEED_PARTS.map((p, i) => ({ ...p, id: `seed-${i}` }));
  return NextResponse.json({ parts });
}
