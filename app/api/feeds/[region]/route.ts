import { isRegionId } from "@/lib/locale";
import { isCssRegion } from "@/lib/markets";
import { buildCssFeedXml, cssFeedResponse } from "@/lib/css-feed";

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const id = region.toLowerCase();
  if (!isRegionId(id) || !isCssRegion(id)) {
    return new Response("CSS product feeds are available for DE, FR, IT, and ES.", { status: 404 });
  }
  const host = request.headers.get("host") ?? "localhost:3456";
  return cssFeedResponse(buildCssFeedXml(id, host));
}
