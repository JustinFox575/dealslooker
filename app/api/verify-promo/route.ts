import { NextResponse } from "next/server";
import { getDeal } from "@/lib/queries";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { asin?: string; code?: string } | null;
  const deal = body?.asin ? getDeal(body.asin) : undefined;
  const code = body?.code?.trim().toUpperCase();
  if (!deal || !code) {
    return NextResponse.json({ ok: false, message: "Missing code or deal." }, { status: 400 });
  }
  const matches = deal.promoCode?.toUpperCase() === code;
  return NextResponse.json({
    ok: matches,
    message: matches
      ? "This sample code matches the row in the starter catalog."
      : "That code is not on this row.",
  });
}
