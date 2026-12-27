import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const languages = new Set(["en", "es", "de", "fr", "it", "ja"]);

export function middleware(request: NextRequest) {
  const lang = request.nextUrl.searchParams.get("lang");
  if (!lang || !languages.has(lang)) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.searchParams.delete("lang");
  const response = NextResponse.redirect(url);
  response.cookies.set("dl_lang", lang, { path: "/", maxAge: 60 * 60 * 24 * 365 });
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.png|logo.webp|app-qr.webp).*)"],
};
