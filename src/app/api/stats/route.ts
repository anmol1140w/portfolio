import { NextResponse } from "next/server";
import { getLiveEcosystemStats } from "@/lib/live-stats";

export const revalidate = 3600;

export async function GET() {
  const stats = await getLiveEcosystemStats();
  return NextResponse.json(stats, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
