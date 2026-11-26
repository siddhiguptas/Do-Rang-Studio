import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    app: "Do Rang Studio",
    tier: "Zero-Cost Free Tier Compliant",
    timestamp: new Date().toISOString(),
  });
}
