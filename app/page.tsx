import Link from "next/link";
import { AppPromo } from "@/components/app-promo";
import { DealCard } from "@/components/deal-card";
import { DealRail } from "@/components/deal-rail";
import { HeroCarousel } from "@/components/hero-carousel";
import { ProductImage } from "@/components/product-image";
import { getLang, getRegion, phrase, t } from "@/lib/i18n";
import { chrome } from "@/lib/locale";
import { hasPromo } from "@/lib/format";
import { amazonBestSellers, byDiscount, byHot, byRated, bySales, filterDeals } from "@/lib/queries";
import type { Deal, Lang } from "@/lib/types";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; percent_off?: string }>;
}) {
  const lang = await getLang();
  const region = await getRegion();
  const params = await searchParams;
  const minDiscount = Number(params.percent_off || 0) || undefined;
  const deals = byDiscount(filterDeals({ region, query: params.q, minDiscount }));
  const top =
    params.q || minDiscount
      ? deals.slice(0, 12)
      : fillRail(amazonBestSellers(filterDeals({ region }), 12, region), deals, 12);
  const promoCodes = bySales(filterDeals({ region, query: params.q, promoOnly: true })).filter(
    (deal) => !top.some((item) => item.id === deal.id),
  ).slice(0, 12);
  const used = new Set([...top, ...promoCodes].map((deal) => deal.id));
  const youMayLike = uniqueByBrand(
    byRated(filterDeals({ region, query: params.q })).filter((deal) => !used.has(deal.id)),
  ).slice(0, 12);
  const pictured = filterDeals({ region }).filter((deal) => deal.image);
  const picks = mixCategories(byHot(pictured), 3);
  const tech =
    pictured.find((deal) => deal.category === "Electronics") ?? pictured[0];
  const kitchen = fillRail(
    pictured.filter((deal) => deal.category === "Kitchen" || deal.category === "Home"),
    pictured,
    2,
  );
  const promo = fillRail(
    bySales(pictured.filter((deal) => hasPromo(deal))),
    pictured,
    3,
  );
  const giveaway =
    pictured.find((deal) => deal.category === "Electronics" && deal.id !== tech?.id) ??
    pictured.find((deal) => deal.id !== tech?.id) ??
    pictured[1] ??
    tech;
  const heroPhotos = fillRail(
    pictured.filter((deal) => deal.category === "Electronics" || deal.category === "Kitchen"),
    pictured,
    3,
  );
  const xmasPhotos = fillRail(holidayDeals(pictured), pictured, 3);

  return (
    <section className="page home-page">
      <div className="wrap">
        <div className="bento">
          <HeroCarousel
            slides={[
              {
                id: "prices",
                href: "/top",
                title: phrase(lang, chrome.heroTitle),
                body: phrase(lang, chrome.heroBody),
                cta: phrase(lang, chrome.shopNow),
                theme: "prices",
                photos: heroPhotos.map(heroPhoto),
              },
              {
                id: "xmas",
                href: "/?q=christmas",
                kicker: phrase(lang, chrome.xmasKicker),
                title: phrase(lang, chrome.xmasTitle),
                body: phrase(lang, chrome.xmasBody),
                cta: phrase(lang, chrome.shopNow),
                theme: "xmas",
                photos: xmasPhotos.map(heroPhoto),
              },
            ]}
          />

          <Link href="/top" className="bento-card bento-picks">
            <h2>{phrase(lang, chrome.topPicks)}</h2>
            <ol>
              {picks.map((deal, index) => (
                <li key={deal.id}>
                  <span>{index + 1}</span>
                  <BentoPhoto deal={deal} />
                  <em>{shortTitle(deal, lang)}</em>
                </li>
              ))}
            </ol>
            <span className="view-all">{phrase(lang, chrome.viewAll)}</span>
          </Link>

          <Link href="/tech" className="bento-card bento-tech">
            <h2>{phrase(lang, chrome.tech)}</h2>
            <BentoPhoto deal={tech} className="photo" />
            <span className="shop-pill">{phrase(lang, chrome.shopNow)}</span>
          </Link>

          <Link href="/collections/kitchen" className="bento-card bento-gifts">
            <h2>{phrase(lang, chrome.kitchen)}</h2>
            <span className="gift-row" aria-hidden="true">
              {kitchen.map((deal) => (
                <BentoPhoto key={deal.id} deal={deal} />
              ))}
            </span>
            <span className="shop-pill">{phrase(lang, chrome.shopNow)}</span>
          </Link>

          <Link href="/giveaway" className="bento-card bento-give">
            <div className="bento-copy">
              <h2>{phrase(lang, chrome.giveaway)}</h2>
              <p>{giveaway ? shortTitle(giveaway, lang) : ""}</p>
            </div>
            <BentoPhoto deal={giveaway} className="give-photo" />
            <span className="shop-pill light">{phrase(lang, chrome.join)}</span>
          </Link>

          <Link href="/promo-codes" className="bento-card bento-promo">
            <h2>{phrase(lang, chrome.amazon)}</h2>
            <span className="promo-row">
              {promo.map((deal) => (
                <BentoPhoto key={deal.id} deal={deal} />
              ))}
            </span>
            <span className="view-all">{phrase(lang, chrome.viewAll)}</span>
          </Link>
        </div>

        <HomeRail
          title={
            params.q
              ? `${phrase(lang, {
                  en: "Results for",
                  es: "Resultados para",
                  de: "Ergebnisse für",
                  fr: "Résultats pour",
                  it: "Risultati per",
                  ja: "検索結果",
                })} “${params.q}”`
              : minDiscount
                ? `${phrase(lang, chrome.over50).replace("50", String(minDiscount))}`
                : phrase(lang, chrome.today)
          }
          href="/top"
          viewAll={phrase(lang, chrome.viewAll)}
          deals={top}
          lang={lang}
        />
        {!params.q && promoCodes.length > 0 ? (
          <HomeRail
            title={phrase(lang, chrome.promoCodes)}
            href="/promo-codes"
            viewAll={phrase(lang, chrome.viewAll)}
            deals={promoCodes}
            lang={lang}
          />
        ) : null}
        {!params.q && youMayLike.length > 0 ? (
          <HomeRail
            title={phrase(lang, chrome.youMayLike)}
            href="/hot"
            viewAll={phrase(lang, chrome.viewAll)}
            deals={youMayLike}
            lang={lang}
          />
        ) : null}
      </div>
      <AppPromo deals={deals.slice(0, 3)} lang={lang} />
    </section>
  );
}

function BentoPhoto({ deal, className }: { deal?: Deal; className?: string }) {
  if (!deal) return null;
  return (
    <span className={`bento-photo${className ? ` ${className}` : ""}`}>
      {deal.image ? <ProductImage src={deal.image} sizes="180px" /> : <i style={{ background: deal.accent }} />}
    </span>
  );
}

function HomeRail({
  title,
  href,
  viewAll,
  deals,
  lang,
}: {
  title: string;
  href: string;
  viewAll: string;
  deals: Deal[];
  lang: Lang;
}) {
  if (deals.length === 0) return null;
  return (
    <>
      <div className="section-title">
        <h2 className="home-title">{title}</h2>
        <Link href={href} className="view-all-btn">
          {viewAll}
          <span aria-hidden="true">→</span>
        </Link>
      </div>
      <DealRail>
        {deals.map((deal, index) => (
          <DealCard key={deal.id} deal={deal} lang={lang} rank={index + 1} />
        ))}
      </DealRail>
    </>
  );
}

function fillRail(preferred: Deal[], fallback: Deal[], limit: number): Deal[] {
  const out = [...preferred];
  const used = new Set(out.map((deal) => deal.id));
  for (const deal of fallback) {
    if (used.has(deal.id)) continue;
    out.push(deal);
    used.add(deal.id);
    if (out.length >= limit) break;
  }
  return out.slice(0, limit);
}

function mixCategories(list: Deal[], limit: number): Deal[] {
  const buckets = new Map<string, Deal[]>();
  for (const deal of list) {
    const key = deal.category || "Other";
    const bucket = buckets.get(key) ?? [];
    bucket.push(deal);
    buckets.set(key, bucket);
  }
  const out: Deal[] = [];
  const used = new Set<string>();
  while (out.length < limit) {
    let added = false;
    for (const bucket of buckets.values()) {
      const next = bucket.find((deal) => !used.has(deal.id));
      if (!next) continue;
      used.add(next.id);
      out.push(next);
      added = true;
      if (out.length >= limit) break;
    }
    if (!added) break;
  }
  return out;
}

function holidayDeals(list: Deal[]): Deal[] {
  const preferred = /wreath|advent calendar|christmas light|string light|ornament|garland|stocking|nutcracker|christmas tree|pre-lit/i;
  const loose = /christmas|xmas/i;
  const first = list.filter((deal) => preferred.test(deal.title.en));
  const rest = list.filter((deal) => loose.test(deal.title.en) && !preferred.test(deal.title.en));
  return [...first, ...rest];
}

function heroPhoto(deal: Deal) {
  return { id: deal.id, image: deal.image, accent: deal.accent };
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

function shortTitle(deal: Deal, lang: Lang) {
  const title = t(deal.title, lang);
  return title.length > 34 ? `${title.slice(0, 32)}…` : title;
}
