import type { Copy } from "./types";

export type Channel = {
  slug: string;
  title: Copy;
  blurb: Copy;
  retailer?: string;
  category?: string;
};

export const retailers: Channel[] = [
  {
    slug: "amazon",
    retailer: "amazon",
    title: { en: "Amazon deals", es: "Ofertas de Amazon" },
    blurb: {
      en: "Prices we are tracking at Amazon.",
      es: "Precios que seguimos en Amazon.",
    },
  },
  {
    slug: "walmart",
    retailer: "walmart",
    title: { en: "Walmart deals", es: "Ofertas de Walmart" },
    blurb: {
      en: "Prices we are tracking at Walmart.",
      es: "Precios que seguimos en Walmart.",
    },
  },
  {
    slug: "target",
    retailer: "target",
    title: { en: "Target deals", es: "Ofertas de Target" },
    blurb: {
      en: "Prices we are tracking at Target.",
      es: "Precios que seguimos en Target.",
    },
  },
  {
    slug: "bestbuy",
    retailer: "bestbuy",
    title: { en: "Best Buy deals", es: "Ofertas de Best Buy" },
    blurb: {
      en: "Prices we are tracking at Best Buy.",
      es: "Precios que seguimos en Best Buy.",
    },
  },
  {
    slug: "ebay",
    retailer: "ebay",
    title: { en: "eBay deals", es: "Ofertas de eBay" },
    blurb: {
      en: "Prices we are tracking on eBay.",
      es: "Precios que seguimos en eBay.",
    },
  },
  {
    slug: "wayfair",
    retailer: "wayfair",
    title: { en: "Wayfair deals", es: "Ofertas de Wayfair" },
    blurb: {
      en: "Prices we are tracking at Wayfair.",
      es: "Precios que seguimos en Wayfair.",
    },
  },
  {
    slug: "shopify",
    retailer: "shopify",
    title: { en: "Shopify deals", es: "Ofertas de Shopify" },
    blurb: {
      en: "Prices we are tracking on Shopify stores.",
      es: "Precios que seguimos en tiendas de Shopify.",
    },
  },
  {
    slug: "aliexpress",
    retailer: "aliexpress",
    title: { en: "AliExpress deals", es: "Ofertas de AliExpress" },
    blurb: {
      en: "This store is on the list. The catalog does not have AliExpress rows yet.",
      es: "Esta tienda está en la lista. El catálogo aún no tiene filas de AliExpress.",
    },
  },
  {
    slug: "fanatics",
    retailer: "fanatics",
    title: { en: "Fanatics deals", es: "Ofertas de Fanatics" },
    blurb: {
      en: "This store is on the list. The catalog does not have Fanatics rows yet.",
      es: "Esta tienda está en la lista. El catálogo aún no tiene filas de Fanatics.",
    },
  },
  {
    slug: "sams-club",
    retailer: "sams-club",
    title: { en: "Sam's Club deals", es: "Ofertas de Sam's Club" },
    blurb: {
      en: "This store is on the list. The catalog does not have Sam's Club rows yet.",
      es: "Esta tienda está en la lista. El catálogo aún no tiene filas de Sam's Club.",
    },
  },
  {
    slug: "mlb-shop",
    retailer: "mlb-shop",
    title: { en: "MLB Shop deals", es: "Ofertas de MLB Shop" },
    blurb: {
      en: "This store is on the list. The catalog does not have MLB Shop rows yet.",
      es: "Esta tienda está en la lista. El catálogo aún no tiene filas de MLB Shop.",
    },
  },
  {
    slug: "lids",
    retailer: "lids",
    title: { en: "Lids deals", es: "Ofertas de Lids" },
    blurb: {
      en: "This store is on the list. The catalog does not have Lids rows yet.",
      es: "Esta tienda está en la lista. El catálogo aún no tiene filas de Lids.",
    },
  },
  {
    slug: "sephora",
    retailer: "sephora",
    title: { en: "Sephora deals", es: "Ofertas de Sephora" },
    blurb: {
      en: "This store is on the list. The catalog does not have Sephora rows yet.",
      es: "Esta tienda está en la lista. El catálogo aún no tiene filas de Sephora.",
    },
  },
  {
    slug: "macys",
    retailer: "macys",
    title: { en: "Macy's deals", es: "Ofertas de Macy's" },
    blurb: {
      en: "This store is on the list. The catalog does not have Macy's rows yet.",
      es: "Esta tienda está en la lista. El catálogo aún no tiene filas de Macy's.",
    },
  },
];

export const aisles: Channel[] = [
  {
    slug: "beauty",
    category: "Beauty",
    title: { en: "Beauty", es: "Belleza" },
    blurb: { en: "Skin and home fragrance.", es: "Piel y aroma para el hogar." },
  },
  {
    slug: "tech",
    category: "Electronics",
    title: { en: "Tech", es: "Tecnología" },
    blurb: { en: "Lights and small gear.", es: "Luces y equipo pequeño." },
  },
  {
    slug: "snacks",
    category: "Grocery",
    title: { en: "Snacks", es: "Snacks" },
    blurb: { en: "Pantry staples on sale.", es: "Despensa en oferta." },
  },
  {
    slug: "toys",
    category: "Toys",
    title: { en: "Toys", es: "Juguetes" },
    blurb: { en: "Play things worth a second look.", es: "Juguetes que merecen otra mirada." },
  },
  {
    slug: "sports",
    category: "Sports",
    title: { en: "Sports", es: "Deporte" },
    blurb: { en: "Shoes and training gear.", es: "Zapatos y equipo." },
  },
  {
    slug: "fashion",
    category: "Fashion",
    title: { en: "Fashion", es: "Moda" },
    blurb: { en: "Bags and everyday clothes.", es: "Bolsos y ropa de diario." },
  },
];

export const householdSections = [
  {
    slug: "pantry",
    title: { en: "Grocery", es: "Despensa" },
    blurb: { en: "Food to keep on the shelf.", es: "Comida para tener en casa." },
  },
  {
    slug: "cleaning",
    title: { en: "Cleaning", es: "Limpieza" },
    blurb: { en: "Soaps and household basics.", es: "Jabones y básicos del hogar." },
  },
  {
    slug: "wellness",
    title: { en: "Health", es: "Salud" },
    blurb: { en: "Daily health staples.", es: "Básicos de salud." },
  },
] as const;

const channelMap = new Map<string, Channel>(
  [...retailers, ...aisles].map((channel) => [channel.slug, channel]),
);

export function getChannel(slug: string): Channel | undefined {
  return channelMap.get(slug);
}
