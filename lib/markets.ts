import type { RegionId } from "./locale";

export type RegionCatalog = {
  currency: string;
  amazonHost: string;
  levantaMarketplace?: string;
  partnerboostCountry?: string;
};

export const regionCatalogs: Record<RegionId, RegionCatalog> = {
  us: { currency: "USD", amazonHost: "www.amazon.com", levantaMarketplace: "amazon.com", partnerboostCountry: "US" },
  ca: { currency: "CAD", amazonHost: "www.amazon.ca", levantaMarketplace: "amazon.ca", partnerboostCountry: "CA" },
  uk: { currency: "GBP", amazonHost: "www.amazon.co.uk", levantaMarketplace: "amazon.co.uk", partnerboostCountry: "UK" },
  de: { currency: "EUR", amazonHost: "www.amazon.de", levantaMarketplace: "amazon.de", partnerboostCountry: "DE" },
  fr: { currency: "EUR", amazonHost: "www.amazon.fr", levantaMarketplace: "amazon.fr", partnerboostCountry: "FR" },
  it: { currency: "EUR", amazonHost: "www.amazon.it", levantaMarketplace: "amazon.it", partnerboostCountry: "IT" },
  es: { currency: "EUR", amazonHost: "www.amazon.es", levantaMarketplace: "amazon.es", partnerboostCountry: "ES" },
  au: { currency: "AUD", amazonHost: "www.amazon.com.au" },
  sa: { currency: "SAR", amazonHost: "www.amazon.sa" },
  sg: { currency: "SGD", amazonHost: "www.amazon.sg" },
};

export const usExtraMarketplaces = ["walmart.com", "wayfair.com", "shopify.com"] as const;

export function catalogFor(region: RegionId | string | undefined): RegionCatalog {
  return regionCatalogs[(region as RegionId) || "us"] ?? regionCatalogs.us;
}

export function regionFromMarketplace(marketplace: string): RegionId {
  const value = marketplace.toLowerCase();
  const match = (Object.entries(regionCatalogs) as [RegionId, RegionCatalog][]).find(
    ([, catalog]) => catalog.levantaMarketplace === value,
  );
  return match?.[0] ?? "us";
}

export function regionFromPbCountry(country: string): RegionId {
  const value = country.toUpperCase();
  const match = (Object.entries(regionCatalogs) as [RegionId, RegionCatalog][]).find(
    ([, catalog]) => catalog.partnerboostCountry === value,
  );
  return match?.[0] ?? "us";
}

/** EU markets where Comparison Shopping Services (CSS) apply. Germany is the primary case. */
export const cssRegions = ["de", "fr", "it", "es"] as const satisfies readonly RegionId[];

export type CssRegionId = (typeof cssRegions)[number];

export function isCssRegion(region: RegionId | string | undefined): region is CssRegionId {
  return region === "de" || region === "fr" || region === "it" || region === "es";
}

export function regionalOrigin(region: RegionId, host: string): string {
  const local = host.includes("localhost") || host.startsWith("127.");
  if (local) {
    const port = host.includes(":") ? host.split(":")[1] : "3456";
    return `http://${region}.localhost:${port}`;
  }
  return `https://${region}.dealslooker.com`;
}
