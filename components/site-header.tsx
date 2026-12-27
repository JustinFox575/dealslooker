import Link from "next/link";
import { LocaleButton } from "@/components/locale-dialog";
import { collections } from "@/lib/catalog";
import { phrase, t, ui } from "@/lib/i18n";
import { chrome, type RegionId } from "@/lib/locale";
import type { Lang } from "@/lib/types";

export function SiteHeader({
  lang,
  region,
  user,
}: {
  lang: Lang;
  region: RegionId;
  user?: { name?: string | null; email?: string | null } | null;
}) {
  const searchLabel = phrase(lang, chrome.search);
  return (
    <header className="site-header" id="top">
      <div className="wrap topbar">
        <Link href="/" className="brand" aria-label="DealsLooker">
          <img src="/logo.webp?v=3" alt="" className="logo" />
        </Link>
        <nav className="quick-links" aria-label="Highlights">
          <Link href="/collections/ending-soon">
            <GiftIcon />
            {phrase(lang, chrome.ending)}
          </Link>
          <Link href="/promo-codes">
            <TicketIcon />
            {t(ui.promos, lang)}
          </Link>
        </nav>
        <form className="header-search" action="/" method="get">
          <SearchIcon />
          <input name="q" placeholder={searchLabel} aria-label={searchLabel} />
        </form>
        <div className="topbar-actions">
          <LocaleButton lang={lang} region={region} />
          {user ? (
            <Link href="/account" className="login-link">
              {user.name || user.email || phrase(lang, chrome.authAccount)}
            </Link>
          ) : (
            <>
              <Link href="/login" className="login-link">
                {phrase(lang, chrome.login)}
              </Link>
              <Link href="/signup" className="signup">
                {phrase(lang, chrome.signup)}
              </Link>
            </>
          )}
        </div>
      </div>
      <div className="wrap subnav">
        <Link href="/amazon">Amazon</Link>
        <Link href="/walmart">Walmart</Link>
        <Link href="/target">Target</Link>
        <details className="menu">
          <summary>{phrase(lang, chrome.moreStores)}</summary>
          <div className="menu-panel">
            <Link href="/bestbuy">Best Buy</Link>
            <Link href="/ebay">eBay</Link>
            <Link href="/wayfair">Wayfair</Link>
          </div>
        </details>
        <details className="menu">
          <summary>{phrase(lang, chrome.topBrands)}</summary>
          <div className="menu-panel">
            <Link href="/name-brand-deals">{t(ui.nameBrands, lang)}</Link>
            <Link href="/brands">{t(ui.brands, lang)}</Link>
            <Link href="/brand/cinderwell">Cinderwell</Link>
            <Link href="/brand/cedar-clay">Cedar & Clay</Link>
          </div>
        </details>
        <details className="menu">
          <summary>{t(ui.collections, lang)}</summary>
          <div className="menu-panel">
            {collections.map((collection) => (
              <Link key={collection.slug} href={`/collections/${collection.slug}`}>
                {t(collection.title, lang)}
              </Link>
            ))}
          </div>
        </details>
        <Link href="/?percent_off=50">{phrase(lang, chrome.over50)}</Link>
        <Link href="/community">{t(ui.community, lang)}</Link>
        <Link href="/shopping-guides">{t(ui.guides, lang)}</Link>
        <details className="menu">
          <summary>{phrase(lang, chrome.about)}</summary>
          <div className="menu-panel">
            <Link href="/about">{t(ui.about, lang)}</Link>
            <Link href="/faq">{t(ui.faq, lang)}</Link>
            <Link href="/contact">{t(ui.contact, lang)}</Link>
            <Link href="/does-dealslooker-work">{t(ui.coverage, lang)}</Link>
          </div>
        </details>
      </div>
    </header>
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

function GiftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <rect x="2" y="7" width="12" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M2 7h12M8 7v7M8 7c-2 0-3.5-2-2.2-3.2C7 2.6 8 4 8 7ZM8 7c2 0 3.5-2 2.2-3.2C9 2.6 8 4 8 7Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function TicketIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2.5 5.5h11v2a1.5 1.5 0 0 0 0 3v2h-11v-2a1.5 1.5 0 0 0 0-3v-2Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 6v6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="1.5 1.5" />
    </svg>
  );
}
