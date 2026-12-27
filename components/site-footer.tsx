import Link from "next/link";
import { phrase } from "@/lib/i18n";
import { cssCopy, footerCopy, type RegionId } from "@/lib/locale";
import { isCssRegion } from "@/lib/markets";
import type { Lang } from "@/lib/types";

const stores = [
  ["Amazon", "/amazon"],
  ["Walmart", "/walmart"],
  ["Target", "/target"],
  ["Best Buy", "/bestbuy"],
  ["eBay", "/ebay"],
  ["Wayfair", "/wayfair"],
  ["AliExpress", "/aliexpress"],
  ["Fanatics", "/fanatics"],
  ["Sam's Club", "/sams-club"],
  ["MLB Shop", "/mlb-shop"],
  ["Lids", "/lids"],
  ["Sephora", "/sephora"],
  ["Macy's", "/macys"],
] as const;

const brands = [
  ["Apple", "/brand/apple"],
  ["Stanley", "/brand/stanley"],
  ["Dyson", "/brand/dyson"],
  ["Ninja", "/brand/ninja"],
  ["Nike", "/brand/nike"],
] as const;

export function SiteFooter({ lang, region }: { lang: Lang; region: RegionId }) {
  const label = (key: keyof typeof footerCopy) => phrase(lang, footerCopy[key]);
  const cssMarket = isCssRegion(region);
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link href="/" aria-label="DealsLooker">
            <img src="/logo.webp?v=3" alt="" className="logo" />
          </Link>
          <nav className="footer-social" aria-label="Social">
            <a href="https://www.instagram.com/dealslooker" target="_blank" rel="noreferrer" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://www.tiktok.com/@dealslooker" target="_blank" rel="noreferrer" aria-label="TikTok">
              <TikTokIcon />
            </a>
            <a href="https://www.youtube.com/@dealslooker" target="_blank" rel="noreferrer" aria-label="YouTube">
              <YouTubeIcon />
            </a>
            <a href="https://www.facebook.com/dealslooker" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FacebookIcon />
            </a>
          </nav>
        </div>
        <nav className="footer-col" aria-label={label("deals")}>
          <h2>{label("deals")}</h2>
          <Link href="/hot">{label("trending")}</Link>
          <Link href="/promo-codes">{label("amazonCodes")}</Link>
          <Link href="/categories">{label("byCategory")}</Link>
          <Link href="/collections">{label("allCollections")}</Link>
          <Link href="/shopping-guides">{label("guides")}</Link>
        </nav>
        <nav className="footer-col" aria-label={label("stores")}>
          <h2>{label("stores")}</h2>
          {stores.map(([name, href]) => (
            <Link key={href} href={href}>
              {name}
            </Link>
          ))}
        </nav>
        <nav className="footer-col" aria-label={label("topBrands")}>
          <h2>{label("topBrands")}</h2>
          {brands.map(([name, href]) => (
            <Link key={href} href={href}>
              {name}
            </Link>
          ))}
          <Link href="/brands">{label("allBrands")}</Link>
        </nav>
        <nav className="footer-col" aria-label={label("company")}>
          <h2>{label("company")}</h2>
          <Link href="/about">{label("aboutUs")}</Link>
          <Link href="/faq">{label("faq")}</Link>
          <Link href="/does-dealslooker-work">{label("where")}</Link>
          <Link href="/contact">{label("contactUs")}</Link>
          {cssMarket ? <Link href="/css">{label("css")}</Link> : null}
        </nav>
      </div>
      <div className="wrap footer-bottom">
        <div className="footer-legal">
          <p>{label("copyright")}</p>
          <div className="footer-legal-right">
            <Link href="/privacy">{label("privacyPolicy")}</Link>
            <Link href="/affiliate-disclosure">{label("affiliate")}</Link>
            <a href="#top" className="to-top" aria-label={label("backTop")}>
              <TopIcon />
            </a>
          </div>
        </div>
        <div className="footer-amazon">
          <span className="amazon-badge" aria-hidden="true">
            <ChatIcon />
          </span>
          <p>
            {label("amazonNotice")}{" "}
            <Link href="/affiliate-disclosure">{label("amazonLink")}</Link>
          </p>
        </div>
        {cssMarket ? (
          <p className="footer-css">
            {phrase(lang, cssCopy.priceMayChange)} {phrase(lang, cssCopy.vat)}. {phrase(lang, cssCopy.shipping)}.{" "}
            <Link href="/css">{label("css")}</Link>
          </p>
        ) : null}
      </div>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14.1 3h2.2a4.7 4.7 0 0 0 3.5 3.4v2.3a6.9 6.9 0 0 1-3.5-1v6.7a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v2.4a3.2 3.2 0 1 0 2.2 3V3Z" />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="2.5" y="6" width="19" height="12" rx="3.2" />
      <path d="M10.5 9.4v5.2L15.2 12 10.5 9.4Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.6 20.5V13h2.5l.4-2.8h-2.9V8.6c0-.8.2-1.4 1.4-1.4h1.5V4.6c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v1.9H8.2V13h2.4v7.5h3Z" />
    </svg>
  );
}

function TopIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M6 14.5 12 8.5l6 6" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" aria-hidden="true">
      <path d="M6 7.5h12a2.5 2.5 0 0 1 2.5 2.5v5A2.5 2.5 0 0 1 18 17.5H10l-4 3v-3H6A2.5 2.5 0 0 1 3.5 15v-5A2.5 2.5 0 0 1 6 7.5Z" />
    </svg>
  );
}
