import { cookies, headers } from "next/headers";
import { phrase, readRegion, regionFromHost, t, ui, type RegionId } from "./locale";
import type { Lang } from "./types";

const languages = new Set<Lang>(["en", "es", "de", "fr", "it", "ja"]);

export async function getLang(): Promise<Lang> {
  const jar = await cookies();
  const value = jar.get("dl_lang")?.value;
  return value && languages.has(value as Lang) ? (value as Lang) : "en";
}

export { phrase, t, ui };

export async function getRegion(): Promise<RegionId> {
  const host = (await headers()).get("host") ?? "";
  const fromHost = regionFromHost(host);
  if (fromHost) return fromHost;
  const jar = await cookies();
  return readRegion(jar.get("dl_region")?.value);
}
