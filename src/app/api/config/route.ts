import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    giveawayName: process.env.GIVEAWAY_NAME || "Giveaway",
  });
}

