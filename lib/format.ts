import { catalogFor } from "./markets";
import type { Deal } from "./types";

export function count(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function compactCount(value: number): string {
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (value >= 1000) {
    const digits = value >= 10_000 ? 0 : 1;
    return `${(value / 1000).toFixed(digits).replace(/\.0$/, "")}k`;
  }
  return String(value);
}

export function storeName(retailer: string): string {
  const names: Record<string, string> = {
    amazon: "Amazon",
    walmart: "Walmart",
    target: "Target",
    bestbuy: "Best Buy",
    ebay: "eBay",
    wayfair: "Wayfair",
    shopify: "Shopify",
  };
  return names[retailer] ?? retailer;
}

export function money(value: number, currency = "USD"): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
    }).format(value);
  } catch {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(value);
  }
}

export function cleanPromoCode(value?: string | null): string | null {
  if (!value) return null;
  const text = String(value).trim();
  if (!text || /^(no|yes|-|n\/a|none|null|undefined)$/i.test(text)) return null;
  return text;
}

export function hasPromo(deal: Deal): boolean {
  return Boolean(cleanPromoCode(deal.promoCode) || deal.coupon);
}

export function currentPrice(deal: Deal): number {
  return deal.promoPrice ?? deal.price;
}

export function discountPercent(deal: Deal): number {
  const current = currentPrice(deal);
  if (deal.listPrice <= 0) return 0;
  return Math.max(0, Math.round(((deal.listPrice - current) / deal.listPrice) * 100));
}

export function storeSearchUrl(retailer: string, query: string, region?: string): string {
  const q = encodeURIComponent(query);
  const amazon = `https://${catalogFor(region).amazonHost}/s?k=${q}`;
  const urls: Record<string, string> = {
    amazon,
    walmart: `https://www.walmart.com/search?q=${q}`,
    target: `https://www.target.com/s?searchTerm=${q}`,
    bestbuy: `https://www.bestbuy.com/site/searchpage.jsp?st=${q}`,
    ebay: `https://www.ebay.com/sch/i.html?_nkw=${q}`,
    wayfair: `https://www.wayfair.com/keyword.php?keyword=${q}`,
  };
  return urls[retailer] ?? `https://www.google.com/search?q=${q}`;
}

export function shopUrl(deal: Deal): string {
  if (deal.shopUrl) return deal.shopUrl;
  return storeSearchUrl(deal.retailer, deal.title.en, deal.region);
}
