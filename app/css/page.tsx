import Link from "next/link";
import { headers } from "next/headers";
import { cssCopy, getRegionById, phrase, regionUrl } from "@/lib/locale";
import { getLang, getRegion } from "@/lib/i18n";
import { cssPageCopy } from "@/lib/css-copy";
import {
  cssCategoryCounts,
  cssCategoryPath,
  cssFeedUrl,
  cssHubGroups,
  cssRegions,
  isCssRegion,
} from "@/lib/css";

export async function generateMetadata() {
  const lang = await getLang();
  return {
    title: phrase(lang, cssPageCopy.metaTitle),
    description: phrase(lang, cssPageCopy.description),
  };
}

export default async function CssPage() {
  const lang = await getLang();
  const region = await getRegion();
  const host = (await headers()).get("host") ?? "localhost:3456";
  const browseHref = isCssRegion(region)
    ? "/"
    : regionUrl("de", `${host.includes("localhost") || host.startsWith("127.") ? "http" : "https"}://${host}/`).toString();
  const countRegion = isCssRegion(region) ? region : "de";
  const counts = cssCategoryCounts(countRegion);
  const groups = cssHubGroups(counts);
  const feeds = cssRegions.map((id) => ({
    id,
    name: phrase(lang, getRegionById(id).name),
    href: cssFeedUrl(id, host),
  }));

  return (
    <article className="page css-page">
      <div className="wrap">
        <div className="prose">
          <p className="css-status">{phrase(lang, cssPageCopy.status)}</p>
          <h1>{phrase(lang, cssPageCopy.title)}</h1>
          <p className="lead">{phrase(lang, cssPageCopy.lead)}</p>

          <section>
            <h2>{phrase(lang, cssPageCopy.whatHeading)}</h2>
            <p>{phrase(lang, cssPageCopy.whatBody)}</p>
          </section>

          <section>
            <h2>{phrase(lang, cssPageCopy.catalogHeading)}</h2>
            <p>{phrase(lang, cssPageCopy.catalogBody)}</p>
          </section>
        </div>

        <section className="css-section">
          <h2>{phrase(lang, cssPageCopy.categoriesHeading)}</h2>
          <p>{phrase(lang, cssPageCopy.categoriesBody)}</p>
          {groups.map((group) => (
            <div key={group.id} className="css-group">
              <h3>{phrase(lang, group.name)}</h3>
              <ul className="css-cat-grid">
                {group.categories.map((category) => (
                  <li key={category.slug}>
                    <Link href={cssCategoryPath(category.slug)}>
                      <strong>{phrase(lang, category.name)}</strong>
                      <span>
                        {counts[category.slug] || 0} {phrase(lang, cssPageCopy.offers)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="css-section">
          <h2>{phrase(lang, cssPageCopy.regionFeedsHeading)}</h2>
          <p>{phrase(lang, cssPageCopy.feedBody)}</p>
          <ul className="css-feeds">
            {feeds.map((feed) => (
              <li key={feed.id} className={feed.id === region ? "is-current" : undefined}>
                <div>
                  <strong>{feed.name}</strong>
                  <code>{feed.href}</code>
                </div>
                <a href={feed.href} rel="nofollow">
                  {phrase(lang, cssPageCopy.openFeed)}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="prose">
          <section>
            <h2>{phrase(lang, cssPageCopy.rulesHeading)}</h2>
            <ul>
              <li>{phrase(lang, cssCopy.priceMayChange)}</li>
              <li>{phrase(lang, cssCopy.vat)}</li>
              <li>{phrase(lang, cssCopy.shipping)}</li>
            </ul>
          </section>

          <section>
            <h2>{phrase(lang, cssPageCopy.advertisersHeading)}</h2>
            <p>{phrase(lang, cssPageCopy.advertisersBody)}</p>
          </section>

          <section>
            <h2>{phrase(lang, cssPageCopy.disclaimerHeading)}</h2>
            <p>{phrase(lang, cssCopy.priceMayChange)}</p>
          </section>

          <p className="related">
            <Link href={browseHref}>{phrase(lang, cssPageCopy.browse)}</Link>
            <Link href="/contact">{phrase(lang, cssPageCopy.contact)}</Link>
            <Link href="/affiliate-disclosure">{phrase(lang, cssPageCopy.affiliate)}</Link>
          </p>
        </div>
      </div>
    </article>
  );
}
