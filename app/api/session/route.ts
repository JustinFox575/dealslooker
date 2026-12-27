import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: string } | null;
  const name = body?.name?.trim().slice(0, 40);
  if (!name) {
    return NextResponse.json({ ok: false, message: "Name required." }, { status: 400 });
  }
  const response = NextResponse.json({ ok: true, name });
  response.cookies.set("dl_user", name, { path: "/", maxAge: 60 * 60 * 24 * 30 });
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set("dl_user", "", { path: "/", maxAge: 0 });
  return response;
}
