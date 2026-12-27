export type Lang = "en" | "es" | "de" | "fr" | "it" | "ja";

export type Copy = { en: string } & Partial<Record<Lang, string>>;

export type PricePoint = {
  at: string;
  price: number;
};

export type Deal = {
  id: string;
  asin: string;
  parentAsin: string;
  title: Copy;
  summary: Copy;
  category: string;
  subcategory: string;
  household?: "pantry" | "cleaning" | "wellness";
  brandSlug: string;
  retailer: string;
  merchantName: string;
  currency: string;
  region?: string;
  marketplace?: string;
  listPrice: number;
  price: number;
  promoPrice: number | null;
  promoCode: string | null;
  coupon?: string | null;
  rating: number;
  ratingsCount: number;
  boughtPastMonth: number;
  lowest90Days: boolean;
  isNameBrand: boolean;
  badges: string[];
  endsAt: string;
  likes: number;
  accent: string;
  priceHistory: PricePoint[];
  image?: string;
  shopUrl?: string;
  source?: "levanta" | "partnerboost" | "sample";
};

export type Brand = {
  slug: string;
  name: string;
  category: string;
  domain: string;
  color: string;
};

export type Collection = {
  slug: string;
  title: Copy;
  badge: Copy;
  blurb: Copy;
  minDiscount?: number;
  maxPrice?: number;
  category?: string;
  household?: Deal["household"];
  promoOnly?: boolean;
  nameBrand?: boolean;
  accent: string;
};

export type GuideTopic = "electronics" | "home" | "kitchen" | "beauty" | "sports" | "tips" | "stores";

export type Guide = {
  slug: string;
  title: Copy;
  description: Copy;
  category: string;
  topic: GuideTopic;
  publishedAt: string;
  author: string;
  body: Copy[];
  featured?: boolean;
  kicker?: Copy;
  heroTitle?: Copy;
  query: {
    category?: string;
    minDiscount?: number;
    promoOnly?: boolean;
    retailer?: string;
  };
};

export type CommunityTag = "all" | "picks" | "codes" | "questions";

export type CommunityReaction = {
  emoji: string;
  count: number;
};

export type CommunityPost = {
  id: string;
  title: Copy;
  body: Copy;
  author: string;
  store: string;
  asin: string;
  votes: number;
  comments: number;
  createdAt: string;
  tag?: CommunityTag;
  featured?: boolean;
  reactions?: CommunityReaction[];
};

export type BestList = {
  slug: string;
  title: Copy;
  description: Copy;
  category?: string;
  limit: number;
};

export type PlacePage = {
  slug: string;
  kind: "country" | "store";
  title: Copy;
  body: Copy;
};
