import Link from "next/link";
import { CommunityPostCard } from "@/components/community-post-card";
import {
  communityCategories,
  communityStores,
  lastPostLabel,
  listCommunityPosts,
  storeTone,
  initialsFor,
  categoryIcon,
} from "@/lib/community";
import { storeName } from "@/lib/format";
import { getLang, getRegion, phrase } from "@/lib/i18n";
import { chrome } from "@/lib/locale";

export const metadata = { title: "Community" };

export default async function CommunityPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; tag?: string; store?: string; category?: string; sort?: string }>;
}) {
  const lang = await getLang();
  const region = await getRegion();
  const filters = await searchParams;
  const posts = listCommunityPosts(region, filters);
  const stores = communityStores(region);
  const categories = communityCategories(region);
  const avatars = posts.filter((post) => !post.featured).slice(0, 4);
  const withFilter = (next: Record<string, string | undefined>) => {
    const params = new URLSearchParams();
    const merged = {
      q: filters.q,
      tag: filters.tag,
      store: filters.store,
      category: filters.category,
      sort: filters.sort,
      ...next,
    };
    for (const [key, value] of Object.entries(merged)) {
      if (value) params.set(key, value);
    }
    const qs = params.toString();
    return qs ? `/community?${qs}` : "/community";
  };

  return (
    <section className="page community-page">
      <div className="community-shell">
        <aside className="comm-side">
          <form className="comm-search" action="/community" method="get">
            {filters.tag ? <input type="hidden" name="tag" value={filters.tag} /> : null}
            {filters.store ? <input type="hidden" name="store" value={filters.store} /> : null}
            {filters.category ? <input type="hidden" name="category" value={filters.category} /> : null}
            <SearchIcon />
            <input name="q" defaultValue={filters.q ?? ""} placeholder={phrase(lang, chrome.commSearch)} aria-label={phrase(lang, chrome.commSearch)} />
          </form>

          <div className="comm-sort">
            <details className="comm-sort-menu">
              <summary>{filters.sort === "new" ? phrase(lang, chrome.commNew) : phrase(lang, chrome.commHot)}</summary>
              <div className="menu-panel">
                <Link href={withFilter({ sort: "hot" })}>{phrase(lang, chrome.commHot)}</Link>
                <Link href={withFilter({ sort: "new" })}>{phrase(lang, chrome.commNew)}</Link>
              </div>
            </details>
          </div>

          <p className="comm-label">{phrase(lang, chrome.commTags)}</p>
          <div className="comm-tags">
            <Link href={withFilter({ tag: undefined })} className={`comm-tag is-all${!filters.tag ? " is-on" : ""}`}>
              <span className="comm-tag-mark" aria-hidden="true">
                ▦
              </span>
              <strong>{phrase(lang, chrome.commAllPosts)}</strong>
              <em>{phrase(lang, chrome.commEveryPost)}</em>
            </Link>
            <Link href={withFilter({ tag: "picks" })} className={`comm-tag is-picks${filters.tag === "picks" ? " is-on" : ""}`}>
              <span className="comm-tag-mark" aria-hidden="true">
                ★
              </span>
              <strong>{phrase(lang, chrome.commPicks)}</strong>
              <em>{phrase(lang, chrome.commPicksHint)}</em>
            </Link>
          </div>

          <p className="comm-label">{phrase(lang, chrome.commStores)}</p>
          <div className="comm-stores">
            {stores.map(([store]) => (
              <Link key={store} href={withFilter({ store: filters.store === store ? undefined : store })} className={filters.store === store ? "is-on" : ""}>
                <span style={{ background: storeTone(store), color: store === "bestbuy" ? "#111" : "#fff" }}>{storeName(store)[0]}</span>
                {storeName(store)}
              </Link>
            ))}
          </div>

          <p className="comm-label">{phrase(lang, chrome.commCategories)}</p>
          <div className="comm-cats">
            {categories.map(([category, count]) => (
              <Link
                key={category}
                href={withFilter({ category: filters.category === category ? undefined : category })}
                className={filters.category === category ? "is-on" : ""}
              >
                <i data-icon={categoryIcon(category)} />
                <span>{category}</span>
                <em>{count}</em>
              </Link>
            ))}
          </div>
        </aside>

        <div className="comm-feed">
          <div className="comm-feed-top">
            <div className="comm-live">
              <span className="comm-faces">
                {avatars.map((post) => (
                  <i key={post.id} style={{ background: post.tone }}>
                    {initialsFor(post.author)}
                  </i>
                ))}
              </span>
              <span>
                {phrase(lang, chrome.commLastPost)} {lastPostLabel(posts, lang)}
              </span>
            </div>
            <Link href="/login" className="comm-bell" aria-label="Alerts">
              <BellIcon />
            </Link>
          </div>

          {posts.length === 0 ? <p className="notice">{phrase(lang, { en: "No posts in this filter yet.", es: "Todavía no hay publicaciones en este filtro." })}</p> : null}
          {posts.map((post) => (
            <CommunityPostCard key={post.id} post={post} lang={lang} href={`/community/posts/${post.id}`} />
          ))}
        </div>
      </div>
      <Link href="/login" className="comm-fab">
        + {phrase(lang, chrome.commPost)}
      </Link>
    </section>
  );
}

function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M8 1.8a3.4 3.4 0 0 0-3.4 3.4v2.2L3.2 9.8v.9h9.6v-.9L11.4 7.4V5.2A3.4 3.4 0 0 0 8 1.8Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M6.4 12.4a1.6 1.6 0 0 0 3.2 0" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
