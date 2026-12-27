import Link from "next/link";
import { notFound } from "next/navigation";
import { DealGrid } from "@/components/deal-card";
import { GuideHero } from "@/components/guide-hero";
import { GuideSubnav } from "@/components/guide-subnav";
import { topicLabel } from "@/lib/guide-topics";
import { getLang, getRegion, phrase, t } from "@/lib/i18n";
import { chrome } from "@/lib/locale";
import { dealsForGuide, getGuide } from "@/lib/queries";

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();
  const lang = await getLang();
  const region = await getRegion();
  const deals = dealsForGuide(guide, region);
  return (
    <article className="page guides-page">
      <GuideSubnav lang={lang} active={guide.topic} />
      <div className="guides-wrap guide-article">
        <p className="guide-kicker">
          <Link href={`/shopping-guides?topic=${guide.topic}`}>{t(topicLabel(guide.topic), lang)}</Link>
          <span>
            {guide.author} · {guide.publishedAt}
          </span>
        </p>
        <h1 className="feed-title">{t(guide.title, lang)}</h1>
        <p className="feed-blurb">{t(guide.description, lang)}</p>
        {guide.featured ? <GuideHero guide={guide} deals={deals} lang={lang} /> : null}
        {guide.body.map((paragraph) => (
          <p key={paragraph.en}>{t(paragraph, lang)}</p>
        ))}
        <DealGrid deals={deals} lang={lang} />
        <p className="comm-back">
          <Link href="/shopping-guides">{phrase(lang, chrome.shoppingGuides)}</Link>
        </p>
      </div>
    </article>
  );
}
