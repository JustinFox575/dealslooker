import { aisles, householdSections, retailers } from "./channels";
import {
  bestLists,
  brands,
  categories,
  collections,
  deals as sampleDeals,
  guides,
  places,
  posts,
} from "./catalog";
import liveDeals from "@/data/live-deals.json";
import amazonCategoryLeaders from "@/data/amazon-category-leaders.json";
import levantaCategoryLeaders from "@/data/levanta-category-leaders.json";
import { isApparelDeal } from "./apparel";
import { cleanPromoCode, currentPrice, discountPercent, hasPromo } from "./format";
import type { RegionId } from "./locale";
import type { BestList, Brand, Collection, CommunityPost, Deal, Guide, PlacePage } from "./types";

const catalog: Deal[] = mergeDeals(
  ((liveDeals as Deal[]).length > 0 ? (liveDeals as Deal[]) : sampleDeals).map(normalizeDeal),
  [...(amazonCategoryLeaders as Deal[]), ...(levantaCategoryLeaders as Deal[])].map(normalizeDeal),
);
export const deals: Deal[] = catalog.filter((deal) => !isApparelDeal(deal));

export function dealRegion(deal: Deal): RegionId {
  return (deal.region as RegionId) || "us";
}

export type DealFilter = {
  region?: RegionId;
  retailer?: string;
  category?: string;
  subcategory?: string;
  brandSlug?: string;
  household?: Deal["household"];
  promoOnly?: boolean;
  nameBrand?: boolean;
  minDiscount?: number;
  maxPrice?: number;
  query?: string;
  endingBefore?: string;
  ids?: string[];
};

export function filterDeals(input: DealFilter = {}): Deal[] {
  const q = input.query?.trim().toLowerCase();
  const region = input.region ?? "us";
  return deals.filter((deal) => {
    if (dealRegion(deal) !== region) return false;
    if (input.ids && !input.ids.includes(deal.id)) return false;
    if (input.retailer && deal.retailer !== input.retailer) return false;
    if (input.category && deal.category.toLowerCase() !== input.category.toLowerCase()) return false;
    if (input.subcategory && deal.subcategory !== input.subcategory) return false;
    if (input.brandSlug && deal.brandSlug !== input.brandSlug) return false;
    if (input.household && deal.household !== input.household) return false;
    if (input.promoOnly && !hasPromo(deal)) return false;
    if (input.nameBrand && !deal.isNameBrand) return false;
    if (input.minDiscount && discountPercent(deal) < input.minDiscount) return false;
    if (input.maxPrice && currentPrice(deal) > input.maxPrice) return false;
    if (input.endingBefore && deal.endsAt > input.endingBefore) return false;
    if (q && !`${deal.title.en} ${deal.title.es} ${deal.brandSlug}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

export function byDiscount(list: Deal[]): Deal[] {
  return [...list].sort((a, b) => discountPercent(b) - discountPercent(a) || b.likes - a.likes);
}

export function bySales(list: Deal[]): Deal[] {
  return [...list].sort(
    (a, b) =>
      (b.boughtPastMonth || 0) - (a.boughtPastMonth || 0) ||
      b.ratingsCount - a.ratingsCount ||
      discountPercent(b) - discountPercent(a),
  );
}

export function byHot(list: Deal[]): Deal[] {
  return [...list].sort((a, b) => b.likes - a.likes || b.ratingsCount - a.ratingsCount);
}

export function byRated(list: Deal[]): Deal[] {
  return [...list].sort(
    (a, b) => b.ratingsCount - a.ratingsCount || b.rating - a.rating || discountPercent(b) - discountPercent(a),
  );
}

export function amazonBestSellers(list: Deal[] = deals, limit = 12, region: RegionId = "us"): Deal[] {
  const byAsin = new Map(list.map((deal) => [deal.asin.toLowerCase(), deal]));
  const resolve = (leader: Deal) => {
    if (dealRegion(leader) !== region) return null;
    const match = byAsin.get(leader.asin.toLowerCase()) || leader;
    if (!match || isApparelDeal(match) || dealRegion(match) !== region) return null;
    return match;
  };
  const pb = (amazonCategoryLeaders as Deal[]).map(resolve).filter((deal): deal is Deal => Boolean(deal));
  const lv = (levantaCategoryLeaders as Deal[]).map(resolve).filter((deal): deal is Deal => Boolean(deal));
  const leaders: Deal[] = [];
  const used = new Set<string>();
  const max = Math.max(pb.length, lv.length);
  for (let i = 0; i < max && leaders.length < limit; i += 1) {
    for (const item of [pb[i], lv[i]]) {
      if (!item) continue;
      const key = item.asin.toLowerCase();
      if (used.has(item.id) || used.has(key)) continue;
      used.add(item.id);
      used.add(key);
      leaders.push(item);
      if (leaders.length >= limit) break;
    }
  }
  if (leaders.length >= limit) return leaders;
  for (const deal of onePerAmazonCategory(list)) {
    const key = deal.asin.toLowerCase();
    if (used.has(deal.id) || used.has(key)) continue;
    used.add(deal.id);
    used.add(key);
    leaders.push(deal);
    if (leaders.length >= limit) break;
  }
  return leaders.slice(0, limit);
}

function onePerAmazonCategory(list: Deal[]): Deal[] {
  const sorted = byRated(list.filter((deal) => deal.retailer === "amazon"));
  const seen = new Set<string>();
  const out: Deal[] = [];
  for (const deal of sorted) {
    if (seen.has(deal.category)) continue;
    seen.add(deal.category);
    out.push(deal);
  }
  return out;
}

function dealKey(deal: Deal): string {
  return `${dealRegion(deal)}:${String(deal.asin || deal.id).toLowerCase()}`;
}

function normalizeDeal(deal: Deal): Deal {
  const promoCode = cleanPromoCode(deal.promoCode);
  const coupon = deal.coupon?.trim() || null;
  return { ...deal, promoCode, coupon };
}

function mergeDeals(primary: Deal[], extra: Deal[]): Deal[] {
  const seen = new Set(primary.map(dealKey));
  const out = [...primary];
  for (const deal of extra) {
    const key = dealKey(deal);
    if (!deal.asin || seen.has(key) || isApparelDeal(deal)) continue;
    seen.add(key);
    out.push(deal);
  }
  return out;
}

export function getDeal(asin: string, region: RegionId = "us"): Deal | undefined {
  const key = asin.toLowerCase();
  return deals.find(
    (deal) => dealRegion(deal) === region && (deal.asin.toLowerCase() === key || deal.id.toLowerCase() === key),
  );
}

export function getBrand(slug: string, region: RegionId = "us"): Brand | undefined {
  const found = brands.find((brand) => brand.slug === slug);
  if (found) return found;
  const deal = deals.find((item) => item.brandSlug === slug && dealRegion(item) === region) || deals.find((item) => item.brandSlug === slug);
  if (!deal) return undefined;
  return {
    slug,
    name: deal.merchantName,
    category: deal.category,
    domain: `${slug}.example`,
    color: deal.accent,
  };
}

export function brandDealCount(slug: string, region: RegionId = "us"): number {
  return deals.filter((deal) => deal.brandSlug === slug && dealRegion(deal) === region).length;
}

export function getCollection(slug: string): Collection | undefined {
  return collections.find((collection) => collection.slug === slug);
}

export function dealsForCollection(collection: Collection, region: RegionId = "us"): Deal[] {
  if (collection.slug === "ending-soon") {
    const from = new Date();
    const to = new Date();
    to.setUTCDate(to.getUTCDate() + 14);
    const start = from.toISOString().slice(0, 10);
    const end = to.toISOString().slice(0, 10);
    return byDiscount(
      filterDeals({ region }).filter((deal) => deal.endsAt >= start && deal.endsAt <= end),
    );
  }
  if (collection.slug === "weekend-reset") {
    return byDiscount(
      filterDeals({ region }).filter(
        (deal) => deal.household === "cleaning" || deal.category === "Home" || deal.category === "Health",
      ),
    ).slice(0, 24);
  }
  return byDiscount(
    filterDeals({
      region,
      category: collection.category,
      household: collection.household,
      promoOnly: collection.promoOnly,
      nameBrand: collection.nameBrand,
      minDiscount: collection.minDiscount,
      maxPrice: collection.maxPrice,
    }),
  );
}

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export function dealsForGuide(guide: Guide, region: RegionId = "us"): Deal[] {
  return byDiscount(filterDeals({ ...guide.query, region }));
}

export function getPost(id: string): CommunityPost | undefined {
  return posts.find((post) => post.id === id);
}

export function getBest(slug: string): BestList | undefined {
  return bestLists.find((list) => list.slug === slug);
}

export function dealsForBest(list: BestList, region: RegionId = "us"): Deal[] {
  if (list.slug === "home") {
    return byDiscount(
      deals.filter(
        (deal) => dealRegion(deal) === region && ["Home", "Household", "Electronics"].includes(deal.category),
      ),
    ).slice(0, list.limit);
  }
  if (list.slug === "under-twenty") {
    return byDiscount(filterDeals({ region, maxPrice: 20 })).slice(0, list.limit);
  }
  return byDiscount(filterDeals({ region, category: list.category })).slice(0, list.limit);
}

export function similarDeals(deal: Deal): Deal[] {
  const region = dealRegion(deal);
  return byDiscount(
    deals.filter(
      (other) =>
        other.id !== deal.id &&
        dealRegion(other) === region &&
        (other.category === deal.category || other.retailer === deal.retailer),
    ),
  ).slice(0, 4);
}

export function getPlace(slug: string): PlacePage | undefined {
  return places.find((place) => place.slug === slug);
}

export function merchantStats(slug: string, region: RegionId = "us") {
  const rows = deals.filter(
    (deal) => dealRegion(deal) === region && (deal.retailer === slug || deal.brandSlug === slug),
  );
  const withCode = rows.filter((deal) => hasPromo(deal));
  return {
    slug,
    deals: rows.length,
    withCode: withCode.length,
    averageDiscount:
      rows.length === 0
        ? 0
        : Math.round(rows.reduce((sum, deal) => sum + discountPercent(deal), 0) / rows.length),
  };
}

export function categoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function dealsForCategory(slug: string, sub?: string, region: RegionId = "us"): Deal[] {
  const category = categoryBySlug(slug);
  if (!category) return [];
  return byDiscount(
    filterDeals({
      region,
      category: category.name.en,
      subcategory: sub,
    }),
  );
}

export { aisles, bestLists, brands, categories, collections, guides, householdSections, places, posts, retailers };
