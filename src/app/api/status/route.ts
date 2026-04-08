import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    app: "nextjs_demo_app",
    node: process.version,
    time: new Date().toISOString(),
  });
}
