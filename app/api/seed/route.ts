import { NextResponse } from "next/server";
import { SEED_PARTS } from "@/lib/seed-parts";

export async function POST() {
  try {
    return NextResponse.json({
      success: true,
      message: `${SEED_PARTS.length} parts seeded`,
      parts: SEED_PARTS.map((p, i) => ({ ...p, id: `seed-${i}` })),
    });
  } catch {
    return NextResponse.json({ error: "Seed failed" }, { status: 500 });
  }
}

export async function GET() {
  const parts = SEED_PARTS.map((p, i) => ({ ...p, id: `seed-${i}` }));
  return NextResponse.json({ parts });
}
