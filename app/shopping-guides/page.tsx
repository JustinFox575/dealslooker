import Link from "next/link";
import { DealGrid } from "@/components/deal-card";
import { GuideHero } from "@/components/guide-hero";
import { GuideSubnav } from "@/components/guide-subnav";
import { ProductImage } from "@/components/product-image";
import { guides } from "@/lib/catalog";
import { topicLabel } from "@/lib/guide-topics";
import { getLang, getRegion, phrase, t } from "@/lib/i18n";
import { chrome } from "@/lib/locale";
import { dealsForGuide, filterDeals } from "@/lib/queries";
import type { Guide, Lang } from "@/lib/types";
import type { RegionId } from "@/lib/locale";

export const metadata = { title: "Shopping Guides" };

export default async function GuidesPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const lang = await getLang();
  const region = await getRegion();
  const { topic } = await searchParams;
  const active = topic || "all";

  if (active === "calendar") {
    return (
      <section className="page guides-page">
        <GuideSubnav lang={lang} active="calendar" />
        <div className="guides-wrap">
          <h1 className="feed-title">{phrase(lang, chrome.guideCalendar)}</h1>
          <p className="feed-blurb">{phrase(lang, chrome.guideCalendarBlurb)}</p>
          <DealGrid deals={endingThisWeek(region)} lang={lang} />
        </div>
      </section>
    );
  }

  const list = guides
    .filter((guide) => active === "all" || guide.topic === active)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  const featured = (active === "all" ? list.find((guide) => guide.featured) : list[0]) ?? list[0];
  const latest = [...guides]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .filter((guide) => guide.slug !== featured?.slug)
    .slice(0, 6);
  const featuredDeals = featured ? dealsForGuide(featured, region) : [];

  return (
    <section className="page guides-page">
      <GuideSubnav lang={lang} active={active} />
      <div className="guides-wrap">
        <h1 className="feed-title">{phrase(lang, active === "all" ? chrome.shoppingGuides : topicLabel(active))}</h1>
        {featured ? (
          <div className="guides-layout">
            <div className="guides-main">
              <Link href={`/shopping-guides/${featured.slug}`} className="guide-feature">
                <GuideHero guide={featured} deals={featuredDeals} lang={lang} />
                <span className="guide-feature-label">{phrase(lang, chrome.featured)}</span>
                <h2>{t(featured.title, lang)}</h2>
                <p>{t(featured.description, lang)}</p>
              </Link>
            </div>
            <aside className="guides-rail">
              <h2>{phrase(lang, chrome.latestGuides)}</h2>
              <ul>
                {latest.map((guide) => (
                  <LatestGuideRow key={guide.slug} guide={guide} lang={lang} region={region} />
                ))}
              </ul>
            </aside>
          </div>
        ) : (
          <p className="notice">{phrase(lang, { en: "No guides in this aisle yet.", es: "Todavía no hay guías en este pasillo." })}</p>
        )}
      </div>
    </section>
  );
}

function LatestGuideRow({ guide, lang, region }: { guide: Guide; lang: Lang; region: RegionId }) {
  const thumb = dealsForGuide(guide, region).find((deal) => deal.image);
  return (
    <li>
      <Link href={`/shopping-guides/${guide.slug}`}>
        <span className="guide-thumb">
          {thumb?.image ? <ProductImage src={thumb.image} sizes="72px" /> : <i />}
        </span>
        <span>
          <small>{t(topicLabel(guide.topic), lang)}</small>
          <strong>{t(guide.title, lang)}</strong>
        </span>
      </Link>
    </li>
  );
}

function endingThisWeek(region: RegionId) {
  return [...filterDeals({ region })].sort((a, b) => a.endsAt.localeCompare(b.endsAt)).slice(0, 20);
}
