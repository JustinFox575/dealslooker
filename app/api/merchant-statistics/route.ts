import { NextResponse } from "next/server";
import { merchantStats } from "@/lib/queries";

export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!slug) {
    return NextResponse.json({ error: { code: "missing_slug", message: "Pass a slug." } }, { status: 400 });
  }
  return NextResponse.json(merchantStats(slug));
}
