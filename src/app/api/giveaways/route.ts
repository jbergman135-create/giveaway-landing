import { NextResponse } from "next/server";
import { giveaways } from "../../../lib/data";

export function GET() {
  return NextResponse.json({ items: giveaways });
}

