import { NextResponse } from "next/server";
import { giveaways } from "../../../../../lib/data";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const found = giveaways.find((g) => g.id === id);
  if (!found) return NextResponse.json({ error: "not_found" }, { status: 404 });
  found.entries += 1;
  return NextResponse.json({ ok: true, giveaway: found });
}

