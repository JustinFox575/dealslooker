import { currentPrice } from "./format";
import { cssCategoryForDeal, cssFeedDeals, getCssCategory } from "./css";
import { catalogFor, regionalOrigin, type CssRegionId } from "./markets";
import type { Deal } from "./types";

function xml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function itemXml(deal: Deal, origin: string, forcedSlug?: string) {
  const category = (forcedSlug && getCssCategory(forcedSlug)) || cssCategoryForDeal(deal);
  const title = deal.title.de || deal.title.en;
  const price = currentPrice(deal).toFixed(2);
  const product = `${origin}/dp/${encodeURIComponent(deal.asin)}`;
  const image = deal.image ? `<g:image_link>${xml(deal.image)}</g:image_link>` : "";
  return `    <item>
      <g:id>${xml(deal.id)}</g:id>
      <title>${xml(title)}</title>
      <link>${xml(product)}</link>
      ${image}
      <g:price>${price} ${xml(deal.currency)}</g:price>
      <g:availability>in stock</g:availability>
      <g:condition>new</g:condition>
      <g:brand>${xml(deal.merchantName || deal.brandSlug)}</g:brand>
      <g:product_type>${xml(category.name.en)}</g:product_type>
      <g:google_product_category>${xml(category.googleProductCategory)}</g:google_product_category>
    </item>`;
}

export function buildCssFeedXml(region: CssRegionId, host: string, slug?: string) {
  const origin = regionalOrigin(region, host);
  const catalog = catalogFor(region);
  const category = slug ? getCssCategory(slug) : undefined;
  const deals = cssFeedDeals(region, slug);
  const label = category ? `${category.name.en} · ${region.toUpperCase()}` : region.toUpperCase();
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Dealslooker CSS ${xml(label)}</title>
    <link>${xml(origin)}</link>
    <description>Comparison shopping catalog for ${xml(catalog.amazonHost)}${category ? ` · ${xml(category.name.en)}` : ""}</description>
${deals.map((deal) => itemXml(deal, origin, slug)).join("\n")}
  </channel>
</rss>
`;
}

export function cssFeedResponse(body: string) {
  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=1800",
    },
  });
}
