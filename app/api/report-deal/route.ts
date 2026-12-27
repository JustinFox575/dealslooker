import { NextResponse } from "next/server";
import { getDeal } from "@/lib/queries";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { asin?: string; note?: string } | null;
  const deal = body?.asin ? getDeal(body.asin) : undefined;
  if (!deal || !body?.note?.trim()) {
    return NextResponse.json({ ok: false, message: "Tell us which price failed." }, { status: 400 });
  }
  return NextResponse.json({
    ok: true,
    message: "Report noted for this demo. Wire this route to your own queue.",
  });
}
