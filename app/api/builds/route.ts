import { NextResponse } from "next/server";

const builds: Record<string, unknown>[] = [];

export async function GET() {
  return NextResponse.json({ builds });
}

export async function POST(request: Request) {
  const body = await request.json();
  const build = { ...body, id: Date.now().toString(), created_at: new Date().toISOString() };
  builds.push(build);
  return NextResponse.json({ build });
}
