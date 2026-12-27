import type { MetadataRoute } from "next";
import { retailers, aisles, householdSections } from "@/lib/channels";
import { bestLists, brands, categories, collections, guides, places, posts } from "@/lib/catalog";
import { listCommunityPosts } from "@/lib/community";
import { cssCategories } from "@/lib/css";
import { deals } from "@/lib/queries";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://dealslooker.com";
  const paths = [
    "",
    "/hot",
    "/top",
    "/promo-codes",
    "/name-brand-deals",
    "/brands",
    "/collections",
    "/categories",
    "/household",
    "/shopping-guides",
    "/best",
    "/community",
    "/about",
    "/faq",
    "/privacy",
    "/affiliate-disclosure",
    "/css",
    ...cssCategories.map((category) => `/css/${category.slug}`),
    "/contact",
    "/app",
    "/giveaway",
    "/does-dealslooker-work",
    ...retailers.map((item) => `/${item.slug}`),
    ...aisles.map((item) => `/${item.slug}`),
    ...householdSections.map((item) => `/household/${item.slug}`),
    ...brands.map((item) => `/brand/${item.slug}`),
    ...collections.map((item) => `/collections/${item.slug}`),
    ...categories.flatMap((category) => [
      `/categories/${category.slug}`,
      ...category.subs.map((sub) => `/categories/${category.slug}/${sub.slug}`),
    ]),
    ...categories.map((category) => `/promo-codes/${category.slug}`),
    ...guides.map((guide) => `/shopping-guides/${guide.slug}`),
    ...bestLists.map((list) => `/best/${list.slug}`),
    ...posts.map((post) => `/community/posts/${post.id}`),
    ...listCommunityPosts("us").map((post) => `/community/posts/${post.id}`),
    ...places.map((place) => `/does-dealslooker-work/${place.slug}`),
    ...deals.map((deal) => `/dp/${deal.asin}`),
  ];
  return paths.map((path) => ({ url: `${base}${path}` }));
}
