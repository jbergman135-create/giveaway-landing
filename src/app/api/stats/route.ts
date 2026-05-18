import { NextResponse } from "next/server";
import { stats } from "../../../lib/data";

export function GET() {
  return NextResponse.json(stats);
}

