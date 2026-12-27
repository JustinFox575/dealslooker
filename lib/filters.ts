import { currentPrice, discountPercent, hasPromo } from "./format";
import type { Deal } from "./types";

export type DealSort = "featured" | "sales" | "discount" | "price-asc" | "price-desc" | "ending" | "popular";

export type DealViewFilters = {
  promo: boolean;
  low: boolean;
  category: string | null;
  minDiscount: number;
  minPrice: number;
  maxPrice: number;
  sort: DealSort;
};

const sorts: DealSort[] = ["featured", "sales", "discount", "price-asc", "price-desc", "ending", "popular"];

export function readDealViewFilters(search: URLSearchParams): DealViewFilters {
  const sort = search.get("sort");
  return {
    promo: search.get("promo") === "1",
    low: search.get("low") === "1",
    category: search.get("cat"),
    minDiscount: clamp(Number(search.get("discount") || 0) || 0, 0, 90),
    minPrice: Math.max(0, Number(search.get("min") || 0) || 0),
    maxPrice: Math.max(0, Number(search.get("max") || 0) || 0),
    sort: sorts.includes(sort as DealSort) ? (sort as DealSort) : "featured",
  };
}

export function applyDealViewFilters(deals: Deal[], filters: DealViewFilters): Deal[] {
  const list = deals.filter((deal) => {
    if (filters.promo && !hasPromo(deal)) return false;
    if (filters.low && !deal.lowest90Days) return false;
    if (filters.category && deal.category.toLowerCase() !== filters.category.toLowerCase()) return false;
    if (filters.minDiscount && discountPercent(deal) < filters.minDiscount) return false;
    if (filters.minPrice && currentPrice(deal) < filters.minPrice) return false;
    if (filters.maxPrice && currentPrice(deal) > filters.maxPrice) return false;
    return true;
  });
  if (filters.sort === "sales") {
    return [...list].sort(
      (a, b) =>
        (b.boughtPastMonth || 0) - (a.boughtPastMonth || 0) ||
        b.ratingsCount - a.ratingsCount ||
        discountPercent(b) - discountPercent(a),
    );
  }
  if (filters.sort === "discount") {
    return [...list].sort((a, b) => discountPercent(b) - discountPercent(a) || b.likes - a.likes);
  }
  if (filters.sort === "price-asc") {
    return [...list].sort((a, b) => currentPrice(a) - currentPrice(b));
  }
  if (filters.sort === "price-desc") {
    return [...list].sort((a, b) => currentPrice(b) - currentPrice(a));
  }
  if (filters.sort === "ending") {
    return [...list].sort((a, b) => a.endsAt.localeCompare(b.endsAt));
  }
  if (filters.sort === "popular") {
    return [...list].sort((a, b) => b.likes - a.likes);
  }
  const order = new Map(deals.map((deal, index) => [deal.id, index]));
  return [...list].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}
