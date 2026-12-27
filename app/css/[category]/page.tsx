import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DealFilters } from "@/components/deal-filters";
import { cssCopy, phrase } from "@/lib/locale";
import { getLang, getRegion } from "@/lib/i18n";
import { cssPageCopy } from "@/lib/css-copy";
import { cssCategories, cssFeedUrl, dealsForCssCategory, getCssCategory, isCssRegion } from "@/lib/css";

export function generateStaticParams() {
  return cssCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getCssCategory(slug);
  const lang = await getLang();
  if (!category) return { title: phrase(lang, cssPageCopy.metaTitle) };
  return {
    title: `${phrase(lang, category.name)} · CSS`,
    description: phrase(lang, category.blurb),
  };
}

export default async function CssCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = getCssCategory(slug);
  if (!category) notFound();

  const lang = await getLang();
  const region = await getRegion();
  const host = (await headers()).get("host") ?? "localhost:3456";
  const feedRegion = isCssRegion(region) ? region : "de";
  const deals = dealsForCssCategory(feedRegion, slug);
  const feedHref = cssFeedUrl(feedRegion, host, slug);

  return (
    <article className="page css-page">
      <div className="wrap">
        <p className="css-status">{phrase(lang, cssPageCopy.status)}</p>
        <p className="css-kicker">
          <Link href="/css">{phrase(lang, cssPageCopy.backToCss)}</Link>
        </p>
        <h1 className="feed-title">{phrase(lang, category.name)}</h1>
        <p className="feed-blurb">{phrase(lang, category.blurb)}</p>
        <p className="css-feed-line">
          <a href={feedHref} rel="nofollow">
            {phrase(lang, cssPageCopy.openFeed)}
          </a>
          <code>{feedHref}</code>
        </p>
        <p className="css-rules-line">
          {phrase(lang, cssCopy.vat)} · {phrase(lang, cssCopy.shipping)} · {phrase(lang, cssCopy.priceMayChange)}
        </p>
      </div>
      <div className="wrap">
        {deals.length ? (
          <Suspense fallback={<div className="filter-bar" />}>
            <DealFilters deals={deals} lang={lang} />
          </Suspense>
        ) : (
          <p className="notice">{phrase(lang, cssPageCopy.emptyCategory)}</p>
        )}
      </div>
    </article>
  );
}
