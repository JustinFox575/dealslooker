import { getCssCategory } from "@/lib/css";
import { buildCssFeedXml, cssFeedResponse } from "@/lib/css-feed";
import { isRegionId } from "@/lib/locale";
import { isCssRegion } from "@/lib/markets";

export const dynamic = "force-dynamic";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ region: string; category: string }> },
) {
  const { region, category } = await params;
  const id = region.toLowerCase();
  const slug = category.toLowerCase();
  if (!isRegionId(id) || !isCssRegion(id) || !getCssCategory(slug)) {
    return new Response("Unknown CSS region or category.", { status: 404 });
  }
  const host = request.headers.get("host") ?? "localhost:3456";
  return cssFeedResponse(buildCssFeedXml(id, host, slug));
}
