import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { householdFrom, siteCategoryFromText } from "./site-category.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
loadEnv(resolve(root, ".env.local"));
loadEnv(resolve(root, ".env"));

const LEVANTA_KEY = process.env.LEVANTA_API_KEY?.trim();
const PB_TOKEN = process.env.PARTNERBOOST_TOKEN?.trim();
const LEVANTA = "https://app.levanta.io/api/creator/v2";
const PB = "https://app.partnerboost.com";
const REGION_MARKETS = [
  { region: "us", marketplace: "amazon.com", pb: "US", currency: "USD" },
  { region: "ca", marketplace: "amazon.ca", pb: "CA", currency: "CAD" },
  { region: "uk", marketplace: "amazon.co.uk", pb: "UK", currency: "GBP" },
  { region: "de", marketplace: "amazon.de", pb: "DE", currency: "EUR" },
  { region: "fr", marketplace: "amazon.fr", pb: "FR", currency: "EUR" },
  { region: "it", marketplace: "amazon.it", pb: "IT", currency: "EUR" },
  { region: "es", marketplace: "amazon.es", pb: "ES", currency: "EUR" },
];
const US_EXTRA_MARKETPLACES = ["walmart.com", "wayfair.com", "shopify.com"];
const COLORS = ["#8c4a32", "#245c78", "#3d6b45", "#c47b2b", "#3a4658", "#b4532a", "#7d6b8a", "#2f6f8f", "#4a4038", "#2f7d78"];
const MAX_PER_REGION = 1500;
const LEVANTA_PAGES_HOME = 50;
const LEVANTA_PAGES_REGION = 35;
const LEVANTA_PAGES_EXTRA = 30;
const PB_FBA_PAGES_HOME = 50;
const PB_FBA_PAGES_REGION = 35;
const PB_PROMO_PAGES_HOME = 40;
const PB_PROMO_PAGES_REGION = 25;
const AMAZON_TO_SITE = {
  "home & kitchen": "Home",
  "kitchen & dining": "Kitchen",
  electronics: "Electronics",
  computers: "Electronics",
  "cell phones & accessories": "Electronics",
  "beauty & personal care": "Beauty",
  "health & household": "Health",
  "sports & outdoors": "Sports",
  "toys & games": "Toys",
  baby: "Baby",
  "baby products": "Baby",
  "patio, lawn & garden": "Garden",
  "tools & home improvement": "Home",
  automotive: "Automotive",
  "pet supplies": "Pets",
  "office products": "Office",
  "arts, crafts & sewing": "Crafts",
  appliances: "Appliances",
  "industrial & scientific": "Tools",
  "grocery & gourmet food": "Grocery",
  "musical instruments": "Electronics",
  "video games": "Toys",
  "küche, haushalt & wohnen": "Home",
  "küche & haushalt": "Home",
  "elektronik & foto": "Electronics",
  "computer & zubehör": "Electronics",
  "handy & zubehör": "Electronics",
  "drogerie & körperpflege": "Beauty",
  "gesundheit & haushalt": "Health",
  "sport & freizeit": "Sports",
  spielzeug: "Toys",
  garten: "Garden",
  "garten & freizeit": "Garden",
  baumarkt: "Tools",
  "auto & motorrad": "Automotive",
  haustier: "Pets",
  "bürobedarf & schreibwaren": "Office",
  "lebensmittel & getränke": "Grocery",
  "cuisine et maison": "Home",
  "high-tech": "Electronics",
  informatique: "Electronics",
  "beauté et parfum": "Beauty",
  "hygiène et santé": "Health",
  "sports et loisirs": "Sports",
  "jeux et jouets": "Toys",
  "bébé et puériculture": "Baby",
  jardin: "Garden",
  bricolage: "Tools",
  "auto et moto": "Automotive",
  animalerie: "Pets",
  "fournitures de bureau": "Office",
  épicerie: "Grocery",
  "gros électroménager": "Appliances",
  "petit électroménager": "Appliances",
  "casa e cucina": "Home",
  elettronica: "Electronics",
  informatica: "Electronics",
  bellezza: "Beauty",
  "salute e cura della persona": "Health",
  "sport e tempo libero": "Sports",
  "giochi e giocattoli": "Toys",
  "prima infanzia": "Baby",
  "giardino e giardinaggio": "Garden",
  "fai da te": "Tools",
  "auto e moto": "Automotive",
  "prodotti per animali": "Pets",
  "cancelleria e prodotti per ufficio": "Office",
  "hogar y cocina": "Home",
  electrónica: "Electronics",
  informática: "Electronics",
  "salud y cuidado personal": "Health",
  "deportes y aire libre": "Sports",
  "juguetes y juegos": "Toys",
  bebé: "Baby",
  jardín: "Garden",
  "bricolaje y herramientas": "Tools",
  "coche y moto": "Automotive",
  "productos para mascotas": "Pets",
  "oficina y papelería": "Office",
  "alimentación y bebidas": "Grocery",
  "grandes electrodomésticos": "Appliances",
};

if (!LEVANTA_KEY && !PB_TOKEN) {
  console.error("Missing LEVANTA_API_KEY and/or PARTNERBOOST_TOKEN in .env.local");
  process.exit(1);
}

if (process.argv.includes("--leaders")) {
  const skipPb = process.argv.includes("--levanta");
  const skipLv = process.argv.includes("--pb");
  const only = process.argv.find((arg) => arg.startsWith("--region="))?.slice(9);
  const markets = only ? REGION_MARKETS.filter((market) => market.region === only) : REGION_MARKETS;
  const pbLeaders = [];
  const lvLeaders = [];
  if (PB_TOKEN && !skipPb) {
    for (const market of markets) {
      pbLeaders.push(...(await fetchPartnerBoostCategoryLeaders(market)));
    }
    writeLeaders(pbLeaders, resolve(root, "data/amazon-category-leaders.json"));
  }
  if (LEVANTA_KEY && !skipLv) {
    for (const market of markets) {
      console.log(`Fetching Levanta ${market.marketplace} category bestsellers…`);
      lvLeaders.push(...(await fetchLevantaCategoryLeaders(market)));
    }
    await pool(
      lvLeaders.filter((deal) => deal.asin && !deal.shopUrl),
      6,
      async (deal) => {
        const link = await levantaLink(deal.asin, deal.marketplace || "amazon.com");
        if (link) deal.shopUrl = link;
      },
    );
    writeLeaders(lvLeaders, resolve(root, "data/levanta-category-leaders.json"));
  }
  const leaders = [...pbLeaders, ...lvLeaders];
  if (leaders.length) mergeLeadersIntoCatalog(leaders);
  process.exit(0);
}

const only = process.argv.find((arg) => arg.startsWith("--region="))?.slice(9);
const markets = only ? REGION_MARKETS.filter((market) => market.region === only) : REGION_MARKETS;

if (process.argv.includes("--coupons")) {
  await enrichPromoOffers(markets);
  process.exit(0);
}

if (process.argv.includes("--levanta-only")) {
  if (!LEVANTA_KEY) {
    console.error("Missing LEVANTA_API_KEY");
    process.exit(1);
  }
  const extra = [];
  extra.push(...(await fetchLevantaProducts(markets)));
  extra.push(...(await fetchLevantaDeals(markets)));
  const path = resolve(root, "data/live-deals.json");
  let existing = [];
  try {
    existing = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    existing = [];
  }
  const written = capPerRegion(dedupe([...extra, ...existing]), MAX_PER_REGION);
  writeFileSync(path, `${JSON.stringify(written, null, 2)}\n`);
  console.log(`Wrote ${written.length} offers after Levanta merge`);
  process.exit(0);
}

const deals = [];
if (LEVANTA_KEY) {
  try {
    console.log("Fetching Levanta partner products…");
    deals.push(...(await fetchLevantaProducts(markets)));
  } catch (error) {
    console.error("Levanta products failed:", error.message);
  }
  try {
    console.log("Fetching Levanta deals list…");
    deals.push(...(await fetchLevantaDeals(markets)));
  } catch (error) {
    console.error("Levanta deals failed:", error.message);
  }
}
if (PB_TOKEN) {
  for (const market of markets) {
    try {
      console.log(`Fetching PartnerBoost ${market.pb} products…`);
      deals.push(...(await fetchPartnerBoostProducts(market)));
    } catch (error) {
      console.error(`PartnerBoost FBA ${market.pb} failed:`, error.message);
    }
    try {
      console.log(`Fetching PartnerBoost ${market.pb} promotions…`);
      deals.push(...(await fetchPartnerBoostPromotions(market)));
    } catch (error) {
      console.error(`PartnerBoost promotions ${market.pb} failed:`, error.message);
    }
  }
}

let categoryLeaders = [];
const pbLeaders = [];
const lvLeaders = [];
if (PB_TOKEN) {
  for (const market of markets) {
    try {
      console.log(`Fetching PartnerBoost ${market.pb} category bestsellers…`);
      pbLeaders.push(...(await fetchPartnerBoostCategoryLeaders(market)));
    } catch (error) {
      console.error(`PartnerBoost category bestsellers ${market.pb} failed:`, error.message);
    }
  }
  if (pbLeaders.length) writeLeaders(pbLeaders, resolve(root, "data/amazon-category-leaders.json"));
  categoryLeaders.push(...pbLeaders);
}
if (LEVANTA_KEY) {
  for (const market of markets) {
    try {
      console.log(`Fetching Levanta ${market.marketplace} category bestsellers…`);
      lvLeaders.push(...(await fetchLevantaCategoryLeaders(market)));
    } catch (error) {
      console.error(`Levanta category bestsellers ${market.marketplace} failed:`, error.message);
    }
  }
  if (lvLeaders.length) writeLeaders(lvLeaders, resolve(root, "data/levanta-category-leaders.json"));
  categoryLeaders.push(...lvLeaders);
}

const unique = capPerRegion(dedupe([...categoryLeaders, ...deals]), MAX_PER_REGION);
if (LEVANTA_KEY) {
  await pool(
    unique.filter((deal) => deal.source === "levanta" && deal.asin && !deal.shopUrl),
    6,
    async (deal) => {
      const link = await levantaLink(deal.asin, deal.marketplace || marketplaceFromRetailer(deal.retailer));
      if (link) deal.shopUrl = link;
    },
  );
}

const out = resolve(root, "data/live-deals.json");
let written = unique;
if (only) {
  let existing = [];
  try {
    existing = JSON.parse(readFileSync(out, "utf8"));
  } catch {
    existing = [];
  }
  written = dedupe([
    ...unique,
    ...existing.filter((deal) => (deal.region || "us") !== only),
  ]);
}
writeFileSync(out, `${JSON.stringify(written, null, 2)}\n`);
const counts = written.reduce((acc, deal) => {
  const source = deal.source || "unknown";
  const region = deal.region || "us";
  acc[source] = (acc[source] || 0) + 1;
  acc[region] = (acc[region] || 0) + 1;
  return acc;
}, {});
console.log(`Wrote ${written.length} offers to data/live-deals.json`, counts);

function loadEnv(path) {
  let text = "";
  try {
    text = readFileSync(path, "utf8");
  } catch {
    return;
  }
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

async function fetchLevantaProducts(markets) {
  const collected = [];
  const jobs = [
    ...markets.map((market) => ({
      marketplace: market.marketplace,
      region: market.region,
      currency: market.currency,
      pages: market.region === "us" ? LEVANTA_PAGES_HOME : LEVANTA_PAGES_REGION,
    })),
  ];
  if (markets.some((market) => market.region === "us")) {
    for (const marketplace of US_EXTRA_MARKETPLACES) {
      jobs.push({ marketplace, region: "us", currency: "USD", pages: LEVANTA_PAGES_EXTRA });
    }
  }
  for (const job of jobs) {
    let cursor = "";
    for (let page = 0; page < job.pages; page += 1) {
      const url = new URL(`${LEVANTA}/products`);
      url.searchParams.set("marketplace", job.marketplace);
      url.searchParams.set("limit", "100");
      url.searchParams.set("access", "true");
      if (cursor) url.searchParams.set("cursor", cursor);
      const data = await levanta(url);
      const rows = data.products ?? [];
      if ((page + 1) % 10 === 0 || rows.length < 100) {
        console.log(`  ${job.marketplace} page ${page + 1}: ${rows.length} products`);
      }
      for (const row of rows) {
        const deal = mapProduct(row, job.marketplace, job.region, job.currency);
        if (deal) collected.push(deal);
      }
      cursor = data.cursor;
      if (!cursor || rows.length === 0) break;
      if (page + 1 === job.pages && cursor) {
        console.log(`  ${job.marketplace} still has more after ${job.pages} pages`);
      }
    }
  }
  const withDeal = collected.filter((deal) => deal.hasDeal);
  const chosen = withDeal.length ? withDeal : collected;
  console.log(`  Levanta kept ${chosen.length} deals from ${collected.length} in-stock products`);
  return chosen.map(({ hasDeal, ...deal }) => deal);
}

async function fetchLevantaDeals(markets) {
  const collected = [];
  const jobs = markets.map((market) => ({
    marketplace: market.marketplace,
    region: market.region,
    currency: market.currency,
  }));
  if (markets.some((market) => market.region === "us")) {
    for (const marketplace of US_EXTRA_MARKETPLACES) {
      jobs.push({ marketplace, region: "us", currency: "USD" });
    }
  }
  for (const job of jobs) {
    let cursor = "";
    const pages = job.region === "us" ? 10 : 5;
    for (let page = 0; page < pages; page += 1) {
      const url = new URL(`${LEVANTA}/deals`);
      url.searchParams.set("marketplace", job.marketplace);
      url.searchParams.set("limit", "100");
      if (cursor) url.searchParams.set("cursor", cursor);
      const data = await levanta(url);
      const rows = data.deals ?? [];
      console.log(`  ${job.marketplace} deals page ${page + 1}: ${rows.length}`);
      collected.push(
        ...rows.map((row) => mapDeal(row, job.marketplace, job.region, job.currency)).filter(Boolean),
      );
      cursor = data.cursor;
      if (!cursor || rows.length === 0) break;
    }
  }
  return collected;
}

async function enrichPromoOffers(markets) {
  const path = resolve(root, "data/live-deals.json");
  let existing = [];
  try {
    existing = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    existing = [];
  }
  const extra = [];
  if (LEVANTA_KEY) {
    try {
      console.log("Fetching Levanta deals list…");
      extra.push(...(await fetchLevantaDeals(markets)));
    } catch (error) {
      console.error("Levanta deals failed:", error.message);
    }
  }
  if (PB_TOKEN) {
    for (const market of markets) {
      try {
        console.log(`Fetching PartnerBoost ${market.pb} products…`);
        extra.push(...(await fetchPartnerBoostProducts(market)));
      } catch (error) {
        console.error(`PartnerBoost FBA ${market.pb} failed:`, error.message);
      }
      try {
        console.log(`Fetching PartnerBoost ${market.pb} promotions…`);
        extra.push(...(await fetchPartnerBoostPromotions(market)));
      } catch (error) {
        console.error(`PartnerBoost promotions ${market.pb} failed:`, error.message);
      }
    }
  }
  const written = capPerRegion(dedupe([...extra, ...existing]), MAX_PER_REGION);
  writeFileSync(path, `${JSON.stringify(written, null, 2)}\n`);
  const withOffer = written.filter(hasPromoOffer).length;
  console.log(`Wrote ${written.length} offers (${withOffer} with code or coupon) to data/live-deals.json`);
}

async function fetchLevantaCategoryLeaders(market) {
  const byNative = new Map();
  let cursor = "";
  for (let page = 0; page < 12; page += 1) {
    const url = new URL(`${LEVANTA}/products`);
    url.searchParams.set("marketplace", market.marketplace);
    url.searchParams.set("access", "true");
    url.searchParams.set("limit", "100");
    if (cursor) url.searchParams.set("cursor", cursor);
    const data = await levanta(url);
    const rows = data.products ?? [];
    console.log(`  Levanta ${market.marketplace} bestsellers page ${page + 1}: ${rows.length} products, ${byNative.size} categories`);
    for (const row of rows) {
      keepLevantaLeader(byNative, row, market);
    }
    cursor = data.cursor;
    if (!cursor || rows.length === 0) break;
  }
  const leaders = uniqueLeaderBrands(
    [...byNative.values()].sort((a, b) => (b.ratingsCount || 0) - (a.ratingsCount || 0)),
  );
  console.log(`  Kept ${leaders.length} Levanta ${market.marketplace} category leaders`);
  return leaders.slice(0, 16);
}

function keepLevantaLeader(byNative, row, market) {
  if (isApparel(row.title, row.category, row.brandName)) return;
  if (isJunkTitle(row.title) || isWeakLeader(row.title)) return;
  const deal = mapProduct(row, market.marketplace, market.region, market.currency);
  if (!deal) return;
  const native = String(row.category || deal.category || "Other").trim() || "Other";
  if (isApparel(native)) return;
  const { hasDeal, ...clean } = deal;
  clean.subcategory = native;
  const current = byNative.get(native);
  if (!current || (clean.ratingsCount || 0) > (current.ratingsCount || 0)) {
    byNative.set(native, clean);
  }
}

function uniqueLeaderBrands(list) {
  const seen = new Set();
  const out = [];
  for (const deal of list) {
    const key = (deal.brandSlug || deal.asin).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(deal);
  }
  return out;
}

async function fetchPartnerBoostCategoryLeaders(market) {
  const leaders = [];
  const seen = new Set();
  for (let page = 1; page <= 8; page += 1) {
    const data = await partnerboost("/api/datafeed/get_fba_products", {
      token: PB_TOKEN,
      page_size: 50,
      page,
      relationship: 1,
      sort: 1,
      country_code: market.pb,
      return_link: 1,
      filter_sexual_wellness: 1,
    });
    const rows = data?.data?.list ?? [];
    console.log(`  PartnerBoost ${market.pb} bestsellers page ${page}: ${rows.length} products, ${seen.size} categories`);
    for (const row of rows) {
      const amazonCategory = String(row.category || "Other").trim() || "Other";
      if (seen.has(amazonCategory)) continue;
      if (isApparel(row.category, row.subcategory, row.product_name, row.brand_name)) continue;
      if (isJunkTitle(row.product_name) || isWeakLeader(row.product_name)) continue;
      const deal = mapPartnerBoostProduct(row, market);
      if (!deal) continue;
      seen.add(amazonCategory);
      leaders.push(deal);
    }
    if (!data?.data?.has_more || rows.length === 0) break;
    if (leaders.length >= 16) break;
  }
  console.log(`  Kept ${leaders.length} Amazon ${market.pb} category leaders`);
  return leaders;
}

function writeLeaders(leaders, path) {
  let existing = [];
  try {
    existing = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    existing = [];
  }
  const touched = new Set(leaders.map((deal) => deal.region || "us"));
  const kept = existing.filter((deal) => !touched.has(deal.region || "us"));
  const merged = [...kept, ...leaders];
  writeFileSync(path, `${JSON.stringify(merged, null, 2)}\n`);
  console.log(`Wrote ${merged.length} category leaders to ${path.replace(`${root}/`, "")}`);
}

function mergeLeadersIntoCatalog(leaders) {
  const path = resolve(root, "data/live-deals.json");
  let existing = [];
  try {
    existing = JSON.parse(readFileSync(path, "utf8"));
  } catch {
    existing = [];
  }
  const merged = capPerRegion(dedupe([...leaders, ...existing]), MAX_PER_REGION);
  writeFileSync(path, `${JSON.stringify(merged, null, 2)}\n`);
  console.log(`Merged category leaders into data/live-deals.json (${merged.length} offers)`);
}

function isWeakLeader(title) {
  return /sizing kit|size before you buy|color swatch|sample kit/i.test(String(title || ""));
}

async function fetchPartnerBoostProducts(market) {
  const collected = [];
  const pages = market.region === "us" ? PB_FBA_PAGES_HOME : PB_FBA_PAGES_REGION;
  for (let page = 1; page <= pages; page += 1) {
    const data = await partnerboost("/api/datafeed/get_fba_products", {
      token: PB_TOKEN,
      page_size: 50,
      page,
      relationship: 1,
      sort: 2,
      country_code: market.pb,
      return_link: 1,
      filter_sexual_wellness: 1,
    });
    const rows = data?.data?.list ?? data?.list ?? [];
    if (page % 10 === 0 || rows.length < 50) {
      console.log(`  PartnerBoost FBA ${market.pb} page ${page}: ${rows.length} products`);
    }
    collected.push(...rows.map((row) => mapPartnerBoostProduct(row, market)).filter(Boolean));
    if (!data?.data?.has_more || rows.length === 0) break;
    if (page === pages && data?.data?.has_more) {
      console.log(`  PartnerBoost FBA ${market.pb} still has more after ${pages} pages`);
    }
  }
  return collected;
}

async function fetchPartnerBoostPromotions(market) {
  const raw = [];
  const pages = market.region === "us" ? PB_PROMO_PAGES_HOME : PB_PROMO_PAGES_REGION;
  for (let page = 1; page <= pages; page += 1) {
    const data = await partnerboost("/api/datafeed/get_product_promotions", {
      token: PB_TOKEN,
      page,
      page_size: 50,
      country_code: market.pb,
    });
    const rows = data?.data?.list ?? [];
    if (page % 10 === 0 || rows.length < 50) {
      console.log(`  PartnerBoost promo ${market.pb} page ${page}: ${rows.length}`);
    }
    raw.push(...rows);
    if (!data?.data?.has_more || rows.length === 0) break;
    if (page === pages && data?.data?.has_more) {
      console.log(`  PartnerBoost promotions ${market.pb} still have more after ${pages} pages`);
    }
  }
  const mapped = raw.map((row) => mapPartnerBoostPromotion(row, market)).filter(Boolean);
  const missing = mapped.filter((deal) => !deal.image || !deal.shopUrl);
  const asins = [...new Set(missing.map((deal) => deal.asin))];
  for (let i = 0; i < asins.length; i += 50) {
    const chunk = asins.slice(i, i + 50);
    const data = await partnerboost("/api/datafeed/get_fba_products", {
      token: PB_TOKEN,
      page_size: 50,
      page: 1,
      asins: chunk.join(","),
      relationship: 2,
      return_link: 1,
      country_code: market.pb,
    });
    const rows = data?.data?.list ?? [];
    const byAsin = new Map(rows.map((row) => [row.asin, row]));
    for (const deal of missing) {
      const row = byAsin.get(deal.asin);
      if (!row) continue;
      deal.image = deal.image || row.image;
      deal.shopUrl = deal.shopUrl || row.partnerboost_link || row.link;
      deal.rating = deal.rating || Number(row.rating) || 0;
      deal.ratingsCount = deal.ratingsCount || Number(row.reviews) || 0;
    }
  }
  return mapped;
}

function mapProduct(row, marketplace, region = "us", currency = "USD") {
  if (row.availability === "OUT_OF_STOCK") return null;
  if (isApparel(row.title, row.category, row.brandName)) return null;
  const asin =
    row.primaryId ||
    row.ids?.find((id) => id.label === "ASIN")?.value ||
    row.ids?.[0]?.value;
  if (!asin) return null;
  const listPrice = roundMoney(Number(row.price?.value) || 0);
  const deal = row.deal && row.deal.active !== false ? row.deal : null;
  const price = roundMoney(Number(deal?.discountPrice) || listPrice);
  if (!price) return null;
  const brand = row.brandName || "Store";
  const slug = slugify(brand);
  const aisle = shortCategory([row.category, row.title, brand].join(" "));
  const money = (row.price?.currency || currency || "USD").toUpperCase();
  return {
    id: `lv-${region}-${asin}`,
    asin,
    parentAsin: row.groupId || asin,
    title: { en: row.title || brand },
    summary: { en: `${brand} on ${marketplace}.` },
    category: aisle,
    subcategory: String(row.category || slug).trim() || slug,
    brandSlug: slug,
    retailer: retailerFromMarketplace(marketplace),
    merchantName: brand,
    currency: money,
    region,
    marketplace,
    listPrice: listPrice || price,
    price,
    promoPrice: deal && price !== listPrice ? price : null,
    promoCode: cleanCode(deal?.promoCode),
    coupon: null,
    rating: Number(row.rating) || 0,
    ratingsCount: Number(row.ratingsTotal) || 0,
    boughtPastMonth: 0,
    lowest90Days: Boolean(deal?.verified ?? deal?.active),
    isNameBrand: true,
    badges: offerBadges(cleanCode(deal?.promoCode), null, Boolean(deal)),
    endsAt: (deal?.endDate || "").slice(0, 10) || "2026-12-31",
    likes: 0,
    accent: accent(slug),
    priceHistory: [{ at: today(), price }],
    image: row.image || undefined,
    shopUrl: undefined,
    source: "levanta",
    household: householdFrom(aisle, row.category, row.title),
    hasDeal: Boolean(deal),
  };
}

function mapDeal(row, marketplace, region = "us", currency = "USD") {
  const asin =
    row.productIds?.find((id) => id.label === "ASIN")?.value ||
    row.productIds?.[0]?.value ||
    row.primaryId ||
    "";
  if (!asin) return null;
  if (isApparel(row.title, row.category, row.brand?.name || row.brandName)) return null;
  const listPrice = roundMoney(Number(row.fullPrice) || 0);
  const price = roundMoney(Number(row.discountPrice) || listPrice);
  if (!price) return null;
  const brand = row.brand?.name || row.brandName || "Store";
  const slug = slugify(brand);
  return {
    id: `lv-${region}-${asin}`,
    asin,
    parentAsin: asin,
    title: { en: row.title || brand },
    summary: { en: `${brand} deal on ${marketplace}.` },
    category: shortCategory([row.category, row.title, brand].join(" ")),
    subcategory: String(row.category || slug).trim() || slug,
    brandSlug: slug,
    retailer: retailerFromMarketplace(marketplace),
    merchantName: brand,
    currency,
    region,
    marketplace,
    listPrice: listPrice || price,
    price,
    promoPrice: price !== listPrice ? price : null,
    promoCode: cleanCode(row.promoCode),
    coupon: null,
    rating: 0,
    ratingsCount: 0,
    boughtPastMonth: 0,
    lowest90Days: Boolean(row.verified),
    isNameBrand: true,
    badges: offerBadges(cleanCode(row.promoCode), null, true),
    endsAt: (row.endDate || "").slice(0, 10) || "2026-12-31",
    likes: 0,
    accent: accent(slug),
    priceHistory: [{ at: today(), price }],
    image: row.image || undefined,
    shopUrl: undefined,
    source: "levanta",
  };
}

function mapPartnerBoostProduct(row, market = { region: "us", marketplace: "amazon.com", currency: "USD", pb: "US" }) {
  const asin = row.asin;
  const title = row.product_name || row.title;
  if (!asin || !title) return null;
  if (isApparel(title, row.category, row.subcategory, row.brand_name)) return null;
  if (isJunkTitle(title)) return null;
  const listPrice = roundMoney(moneyNumber(row.original_price));
  const price = roundMoney(moneyNumber(row.discount_price) || listPrice);
  if (!price) return null;
  if (listPrice > 0 && listPrice / price > 6) return null;
  const brand = row.brand_name || "Amazon";
  const slug = slugify(brand);
  const bought = Number(String(row.monthly_purchase_volume || "").replace(/[^\d]/g, "")) || 0;
  return {
    id: `pb-${market.region}-${asin}`,
    asin,
    parentAsin: row.parent_asin || asin,
    title: { en: title },
    summary: { en: `${brand} on ${market.marketplace}.` },
    category: shortCategory([row.category, row.subcategory, title].join(" ")),
    subcategory: row.subcategory || row.category || slug,
    brandSlug: slug,
    retailer: "amazon",
    merchantName: brand,
    currency: market.currency,
    region: market.region,
    marketplace: market.marketplace,
    listPrice: listPrice || price,
    price,
    promoPrice: price !== listPrice ? price : null,
    promoCode: cleanCode(row.discount_code),
    coupon: couponValue(row.coupon),
    rating: Number(row.rating) || 0,
    ratingsCount: Number(row.reviews) || 0,
    boughtPastMonth: bought,
    lowest90Days: false,
    isNameBrand: true,
    badges: offerBadges(cleanCode(row.discount_code), couponValue(row.coupon), true),
    endsAt: (row.acc_end_date || "").slice(0, 10) || "2026-12-31",
    likes: 0,
    accent: accent(slug),
    priceHistory: [{ at: today(), price }],
    image: row.image || undefined,
    shopUrl: row.partnerboost_link || row.link || undefined,
    source: "partnerboost",
    household: householdFrom(shortCategory([row.category, row.subcategory, title].join(" ")), row.category, title),
  };
}

function mapPartnerBoostPromotion(row, market = { region: "us", marketplace: "amazon.com", currency: "USD", pb: "US" }) {
  const offer = promotionOffer(row.promotions || []);
  const promo = offer.promo;
  const title = row.product_name;
  const asin = row.asin;
  if (!asin || !title || !promo) return null;
  if (isApparel(title)) return null;
  if (isJunkTitle(title)) return null;
  const listPrice = roundMoney(moneyNumber(promo.original_price));
  const price = roundMoney(moneyNumber(promo.promotional_price) || listPrice);
  if (!price) return null;
  if (listPrice > 0 && listPrice / price > 6) return null;
  const slug = slugify(title.split(" ")[0] || "brand");
  return {
    id: `pb-${market.region}-${asin}`,
    asin,
    parentAsin: asin,
    title: { en: title },
    summary: { en: `Amazon promotion on ${market.marketplace}.` },
    category: shortCategory(title),
    subcategory: slug,
    brandSlug: slug,
    retailer: "amazon",
    merchantName: title.split(" ")[0] || "Amazon",
    currency: market.currency,
    region: market.region,
    marketplace: market.marketplace,
    listPrice: listPrice || price,
    price,
    promoPrice: price !== listPrice ? price : null,
    promoCode: offer.promoCode,
    coupon: offer.coupon,
    rating: 0,
    ratingsCount: 0,
    boughtPastMonth: 0,
    lowest90Days: false,
    isNameBrand: true,
    badges: offerBadges(offer.promoCode, offer.coupon, true),
    endsAt: (promo.end_date || "").slice(0, 10) || "2026-12-31",
    likes: 0,
    accent: accent(slug),
    priceHistory: [{ at: today(), price }],
    image: undefined,
    shopUrl: undefined,
    source: "partnerboost",
    household: householdFrom(shortCategory(title), title),
  };
}

async function levanta(url) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 45000);
    try {
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${LEVANTA_KEY}` },
        signal: ac.signal,
      });
      if (!response.ok) {
        const text = await response.text();
        throw new Error(`Levanta ${response.status}: ${text.slice(0, 240)}`);
      }
      return await response.json();
    } catch (error) {
      lastError = error;
      console.error(`  Levanta retry ${attempt + 1}: ${error.message || error}`);
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

async function levantaLink(primaryId, marketplace) {
  try {
    const response = await fetch(`${LEVANTA}/links`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LEVANTA_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        product: { primary_id: primaryId, marketplace },
        subid1: "dealslooker",
      }),
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.url || data.mobileOptimizedUrl || null;
  } catch {
    return null;
  }
}

async function partnerboost(path, body) {
  let lastError;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), 18000);
    try {
      const response = await fetch(`${PB}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: ac.signal,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(`PartnerBoost ${path} ${response.status}: ${JSON.stringify(data).slice(0, 240)}`);
      }
      if (data?.status && data.status.code !== 0 && data.status.code !== "0") {
        throw new Error(`PartnerBoost ${path}: ${data.status.msg || data.status.code}`);
      }
      return data;
    } catch (error) {
      lastError = error;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

function emptyToNull(value) {
  if (!value || value === "-") return null;
  return String(value);
}

function cleanCode(value) {
  if (value == null) return null;
  const text = String(value).trim();
  if (!text || /^(no|yes|-|n\/a|none|null|undefined)$/i.test(text)) return null;
  return text;
}

function couponValue(value) {
  const text = cleanCode(value);
  if (!text) return null;
  const percent = text.match(/(\d+(?:\.\d+)?)\s*%/);
  if (percent) return `${percent[1]}%`;
  const dollars = text.match(/\$\s*(\d+(?:\.\d+)?)/);
  if (dollars) return `$${dollars[1]}`;
  return null;
}

function hasPromoOffer(deal) {
  return Boolean(cleanCode(deal?.promoCode) || couponValue(deal?.coupon) || deal?.coupon);
}

function offerBadges(promoCode, coupon, hasDeal) {
  if (promoCode) return coupon ? ["code", "coupon"] : ["code"];
  if (coupon) return ["coupon"];
  return hasDeal ? ["price-drop"] : [];
}

function promotionOffer(promos) {
  const active = (promos || []).filter((item) => item && (!item.status || item.status === "active"));
  const pool = active.length ? active : promos || [];
  let promoCode = null;
  let coupon = null;
  let promo = pool.find((item) => cleanCode(item.promo_code)) || pool.find((item) => item.promotion_type === "coupon") || pool[0] || null;
  for (const item of pool) {
    promoCode = promoCode || cleanCode(item.promo_code);
    if (item.promotion_type === "coupon") coupon = coupon || couponValue(item.discount) || couponValue(item.promo_code);
  }
  return { promo, promoCode, coupon };
}

function mergeDeal(a, b) {
  const promoCode = cleanCode(a.promoCode) || cleanCode(b.promoCode);
  const coupon = couponValue(a.coupon) || a.coupon || couponValue(b.coupon) || b.coupon || null;
  const left = (a.ratingsCount || 0) >= (b.ratingsCount || 0) ? a : b;
  const right = left === a ? b : a;
  return {
    ...left,
    title: (left.title?.en?.length || 0) >= (right.title?.en?.length || 0) ? left.title : right.title,
    image: left.image || right.image,
    shopUrl: left.shopUrl || right.shopUrl,
    promoCode,
    coupon: coupon || null,
    promoPrice: left.promoPrice ?? right.promoPrice,
    rating: left.rating || right.rating,
    ratingsCount: left.ratingsCount || right.ratingsCount,
    boughtPastMonth: left.boughtPastMonth || right.boughtPastMonth,
    badges: offerBadges(promoCode, coupon, true),
    lowest90Days: Boolean(left.lowest90Days || right.lowest90Days),
  };
}

function moneyNumber(value) {
  if (value == null || value === "" || value === "-") return 0;
  const n = Number(String(value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function dealKey(deal) {
  return `${deal.region || "us"}:${String(deal.asin || deal.id).toLowerCase()}`;
}

function dedupe(list) {
  const map = new Map();
  for (const deal of list) {
    const key = dealKey(deal);
    const prev = map.get(key);
    map.set(key, prev ? mergeDeal(prev, deal) : deal);
  }
  return [...map.values()].sort((a, b) => {
    const da = a.listPrice > 0 ? (a.listPrice - (a.promoPrice ?? a.price)) / a.listPrice : 0;
    const db = b.listPrice > 0 ? (b.listPrice - (b.promoPrice ?? b.price)) / b.listPrice : 0;
    return db - da;
  });
}

function capPerRegion(list, maxPer) {
  const counts = {};
  const seen = new Set();
  const out = [];
  const take = (pred, limit = maxPer) => {
    for (const deal of list) {
      const key = dealKey(deal);
      if (seen.has(key) || !pred(deal)) continue;
      const region = deal.region || "us";
      if ((counts[region] || 0) >= Math.min(limit, maxPer)) continue;
      seen.add(key);
      counts[region] = (counts[region] || 0) + 1;
      out.push(deal);
    }
  };
  take((deal) => deal.source === "levanta", Math.floor(maxPer * 0.3));
  take((deal) => hasPromoOffer(deal));
  take(() => true);
  return out;
}

async function pool(items, size, work) {
  let index = 0;
  async function worker() {
    while (index < items.length) {
      const current = items[index];
      index += 1;
      await work(current);
    }
  }
  await Promise.all(Array.from({ length: Math.min(size, items.length) || 1 }, worker));
}

function retailerFromMarketplace(marketplace) {
  if (marketplace?.includes("walmart")) return "walmart";
  if (marketplace?.includes("wayfair")) return "wayfair";
  if (marketplace?.includes("shopify")) return "shopify";
  return "amazon";
}

function marketplaceFromRetailer(retailer) {
  if (retailer === "walmart") return "walmart.com";
  if (retailer === "wayfair") return "wayfair.com";
  if (retailer === "shopify") return "shopify.com";
  return "amazon.com";
}

function isJunkTitle(title) {
  const text = String(title || "").trim();
  if (text.length < 10) return true;
  return /extra fee|shipping fee|service fee|handling fee/i.test(text);
}

function isApparel(...parts) {
  const text = parts.filter(Boolean).join(" ").toLowerCase();
  if (!text) return false;
  if (
    /clothing,\s*shoes\s*&\s*jewelry|women'?s clothing|men'?s clothing|boys'? clothing|girls'? clothing|\bapparel\b|\bfashion\b|\bshoes\b|\bclothing\b/.test(
      text,
    )
  ) {
    return true;
  }
  return /\b(pajama|pyjamas?|nightgown|robe|bra|bras|brassiere|lingerie|underwear|panty|panties|briefs?|boxers?|shapewear|sweater|sweaters|cardigan|hoodie|sweatshirt|t-?shirts?|tank tops?|blouse|blouses|dress|dresses|gown|skirt|skirts|jeans|pants|trousers|palazzo|leggings|joggers|shorts|jacket|jackets|coat|coats|parka|windbreaker|romper|jumpsuit|bodysuit|swimsuit|swimwear|bikini|socks?|stockings?|tights|shoes?|boots?|sandals?|sneakers?|trainers?|loafers?|heels?|slippers?|clogs?|mules?|oxfords?|wedges?|outfit|apparel|clothing|pullover|vests?|polo|shirts?|activewear|sportswear|sweatsuit|tracksuit|workout tops?|yoga pants?)\b/i.test(
    text,
  );
}

function shortCategory(value) {
  const text = String(value || "");
  const first = text.split(/[>\/|]/)[0].trim();
  return AMAZON_TO_SITE[first.toLowerCase()] || siteCategoryFromText(text);
}

function guessCategory(title) {
  return siteCategoryFromText(title);
}

function slugify(value) {
  return (
    String(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48) || "brand"
  );
}

function accent(seed) {
  let hash = 0;
  for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return COLORS[hash % COLORS.length];
}

function roundMoney(value) {
  return Math.round(Number(value) * 100) / 100;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}
