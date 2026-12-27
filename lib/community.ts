import { discountPercent } from "./format";
import { byHot, filterDeals, getDeal } from "./queries";
import type { RegionId } from "./locale";
import type { CommunityPost, CommunityReaction, CommunityTag, Copy, Deal, Lang } from "./types";

const AUTHORS = ["Mina C.", "Owen P.", "Priya N.", "James L.", "Elena R.", "Chris T.", "Dana K.", "Noah B.", "Sofia M.", "Luis A."];
const AVATAR_TONES = ["#fb923c", "#38bdf8", "#a78bfa", "#f472b6", "#34d399", "#fbbf24", "#60a5fa", "#f87171"];

const TITLE_LINES: Copy[] = [
  { en: "This drop is worth a look", es: "Esta bajada vale la pena" },
  { en: "Is this the low for now?", es: "¿Es el mínimo por ahora?" },
  { en: "Code still applying for me", es: "El código me sigue aplicando" },
  { en: "Clean cut, no extra steps", es: "Bajada limpia, sin pasos extra" },
  { en: "Anyone else watching this one?", es: "¿Alguien más está viendo este?" },
];

const BODY_LINES: Copy[] = [
  { en: "The cut on this row matches the history in the catalog.", es: "La bajada de esta fila coincide con el historial del catálogo." },
  { en: "I would grab it if I already needed one.", es: "Lo compraría si ya lo necesitaba." },
  { en: "The listed code still shows on this listing.", es: "El código listado sigue apareciendo en esta ficha." },
  { en: "This is the 90-day low on the detail page.", es: "Es el mínimo de 90 días en la ficha." },
  { en: "Price looks honest in this catalog.", es: "El precio se ve honesto en este catálogo." },
];

export type CommunityFilters = {
  q?: string;
  tag?: string;
  store?: string;
  category?: string;
  sort?: string;
};

export type CommunityCard = CommunityPost & {
  deal?: Deal;
  initials: string;
  tone: string;
};

export function listCommunityPosts(region: RegionId, filters: CommunityFilters = {}): CommunityCard[] {
  const featured = welcomePost();
  const pictured = uniqueByBrand(byHot(filterDeals({ region }).filter((deal) => deal.image))).slice(0, 18);
  const cards = [featured, ...pictured.map((deal, index) => dealPost(deal, index))];
  const q = filters.q?.trim().toLowerCase();
  let out = cards.filter((post) => {
    if (post.featured && (filters.store || filters.category || q || (filters.tag && filters.tag !== "picks"))) return false;
    if (filters.tag === "picks" && post.tag !== "picks" && !post.featured) return false;
    if (filters.tag === "codes" && post.tag !== "codes") return false;
    if (filters.tag === "questions" && post.tag !== "questions") return false;
    if (filters.store && post.store !== filters.store) return false;
    if (filters.category && post.deal && post.deal.category.toLowerCase() !== filters.category.toLowerCase()) return false;
    if (filters.category && !post.deal) return false;
    if (q) {
      const hay = `${post.title.en} ${post.body.en} ${post.author} ${post.deal?.title.en ?? ""} ${post.store}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  if (filters.sort === "new") {
    out = [...out].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  } else {
    out = [...out].sort((a, b) => Number(b.featured) - Number(a.featured) || b.votes - a.votes);
  }
  return out;
}

export function getCommunityPost(id: string, region: RegionId): CommunityCard | undefined {
  return listCommunityPosts(region).find((post) => post.id === id);
}

export function communityStores(region: RegionId) {
  const counts = new Map<string, number>();
  for (const post of listCommunityPosts(region)) {
    if (!post.store || post.featured) continue;
    counts.set(post.store, (counts.get(post.store) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

export function communityCategories(region: RegionId) {
  const counts = new Map<string, number>();
  for (const post of listCommunityPosts(region)) {
    const category = post.deal?.category;
    if (!category) continue;
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

export function lastPostLabel(posts: CommunityCard[], lang: Lang) {
  const latest = [...posts]
    .filter((post) => !post.featured)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0] ?? posts[0];
  if (!latest) return "";
  return relativeTime(latest.createdAt, lang);
}

export function relativeTime(iso: string, lang: Lang) {
  const mins = Math.max(1, Math.round((Date.now() - Date.parse(iso)) / 60000));
  if (mins < 60) {
    return lang === "es" ? `hace ${mins} min` : `${mins} minute${mins === 1 ? "" : "s"} ago`;
  }
  const hours = Math.round(mins / 60);
  if (hours < 24) {
    return lang === "es" ? `hace ${hours} h` : `${hours} hour${hours === 1 ? "" : "s"} ago`;
  }
  const days = Math.round(hours / 24);
  if (days < 14) {
    return lang === "es" ? `hace ${days} d` : `${days} day${days === 1 ? "" : "s"} ago`;
  }
  const weeks = Math.round(days / 7);
  return lang === "es" ? `hace ${weeks} sem.` : `${weeks} week${weeks === 1 ? "" : "s"} ago`;
}

export function initialsFor(name: string) {
  const parts = name.replace(/[.]/g, "").split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "D") + (parts[1]?.[0] ?? "")).toUpperCase();
}

export function storeTone(store: string) {
  const map: Record<string, string> = {
    amazon: "#f97316",
    walmart: "#0071ce",
    target: "#cc0000",
    bestbuy: "#facc15",
    ebay: "#e53238",
    wayfair: "#7c3aed",
  };
  return map[store] ?? "#fb923c";
}

export function categoryIcon(category: string) {
  const key = category.toLowerCase();
  if (key.includes("kitchen") || key.includes("home") || key.includes("household")) return "home";
  if (key.includes("electronic") || key.includes("tech")) return "tech";
  if (key.includes("beauty")) return "beauty";
  if (key.includes("fashion") || key.includes("cloth")) return "fashion";
  if (key.includes("toy")) return "toys";
  if (key.includes("sport")) return "sports";
  if (key.includes("groc")) return "grocery";
  return "tools";
}

function welcomePost(): CommunityCard {
  const createdAt = new Date(Date.now() - 28 * 24 * 3600_000).toISOString();
  return {
    id: "post-welcome",
    title: {
      en: "Welcome to the Dealslooker Community!",
      es: "Bienvenida a la comunidad de Dealslooker",
    },
    body: {
      en: "This is the space to share finds from this catalog, ask about a price, and mark codes that still work.\n— The Dealslooker desk",
      es: "Aquí se comparten hallazgos de este catálogo, se pregunta por un precio y se marcan códigos que aún funcionan.\n— El escritorio de Dealslooker",
    },
    author: "Dealslooker",
    store: "amazon",
    asin: "",
    votes: 42,
    comments: 38,
    createdAt,
    tag: "picks",
    featured: true,
    reactions: [
      { emoji: "🙌", count: 73 },
      { emoji: "🔥", count: 63 },
      { emoji: "❤️", count: 98 },
    ],
    initials: "DL",
    tone: "#ff6a1a",
  };
}

function dealPost(deal: Deal, index: number): CommunityCard {
  const seed = hash(`${deal.asin}:${deal.region ?? "us"}`);
  const variant = seed % TITLE_LINES.length;
  const minutesAgo = 18 + (seed % (60 * 36));
  const createdAt = new Date(Date.now() - minutesAgo * 60_000).toISOString();
  const percent = discountPercent(deal);
  const tag: CommunityTag = deal.promoCode || deal.coupon ? "codes" : percent >= 35 ? "picks" : variant % 2 === 0 ? "questions" : "all";
  const author = AUTHORS[seed % AUTHORS.length];
  const reactions = reactionsFor(deal, seed);
  return {
    id: `post-${deal.asin}`,
    title: TITLE_LINES[variant],
    body: BODY_LINES[deal.promoCode ? 2 : deal.lowest90Days ? 3 : variant],
    author,
    store: deal.retailer,
    asin: deal.asin,
    votes: 1 + (seed % 28) + Math.min(12, Math.floor(percent / 8)),
    comments: seed % 7,
    createdAt,
    tag,
    reactions,
    deal,
    initials: initialsFor(author),
    tone: AVATAR_TONES[(seed + index) % AVATAR_TONES.length],
  };
}

function reactionsFor(deal: Deal, seed: number): CommunityReaction[] {
  const fire = 1 + (seed % 6);
  const heart = deal.likes ? Math.min(12, 1 + (seed % 8)) : seed % 4;
  const out: CommunityReaction[] = [];
  if (discountPercent(deal) >= 25 || fire > 2) out.push({ emoji: "🔥", count: fire });
  if (heart > 0) out.push({ emoji: "❤️", count: heart });
  return out;
}

function uniqueByBrand(list: Deal[]): Deal[] {
  const seen = new Set<string>();
  const out: Deal[] = [];
  for (const deal of list) {
    const key = (deal.brandSlug || deal.asin).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(deal);
  }
  return out;
}

function hash(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  return h;
}

export function resolveDeal(post: CommunityCard, region: RegionId): Deal | undefined {
  if (post.deal) return post.deal;
  if (!post.asin) return undefined;
  return getDeal(post.asin, region);
}
