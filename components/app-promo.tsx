import { ProductImage } from "@/components/product-image";
import { currentPrice, discountPercent, money, storeName } from "@/lib/format";
import { phrase, t } from "@/lib/locale";
import type { Deal, Lang } from "@/lib/types";

export function AppPromo({ deals, lang }: { deals: Deal[]; lang: Lang }) {
  const left = deals[0];
  const right = deals[1] ?? deals[0];
  return (
    <section className="app-promo">
      <div className="app-promo-copy">
        <img className="app-promo-mark" src="/logo.webp?v=3" alt="DealsLooker" />
        <h2>{phrase(lang, copy.title)}</h2>
        <p>{phrase(lang, copy.body)}</p>
        <p className="app-promo-note">{phrase(lang, copy.note)}</p>
        <div className="app-promo-actions">
          <figure className="app-qr">
            <img src="/app-qr.webp" alt="" width={132} height={132} />
            <figcaption>{phrase(lang, copy.scan)}</figcaption>
          </figure>
          <div className="app-stores">
            <span className="store-badge">
              <AppleIcon />
              <span>
                <small>{phrase(lang, copy.soon)}</small>
                App Store
              </span>
            </span>
            <span className="store-badge">
              <PlayIcon />
              <span>
                <small>{phrase(lang, copy.soon)}</small>
                Google Play
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="app-promo-stage" aria-hidden="true">
        <div className="phone phone-left">
          <div className="phone-bar">9:41</div>
          <div className="phone-search">Search DealsLooker</div>
          <div className="phone-tiles">
            <div className="phone-tile green">
              <strong>Promo Codes</strong>
              <em>Save on a storewide code</em>
            </div>
            <div className="phone-tile orange">
              <strong>Hello Deals</strong>
              <em>Today&apos;s shortlist</em>
            </div>
          </div>
          <p className="phone-label">Today&apos;s Top Deals</p>
          <div className="phone-minis">
            {deals.slice(0, 2).map((deal) => (
              <span key={deal.id} className="phone-mini">
                {deal.image ? <ProductImage src={deal.image} sizes="96px" /> : <i style={{ background: deal.accent }} />}
              </span>
            ))}
          </div>
        </div>

        <div className="app-mascot">
          <Mascot />
        </div>

        {right ? (
          <div className="phone phone-right">
            <div className="phone-bar">9:41</div>
            <p className="phone-label">{phrase(lang, copy.today)}</p>
            <div className="phone-product">
              {right.image ? <ProductImage src={right.image} sizes="210px" /> : <i style={{ background: right.accent }} />}
            </div>
            <p className="phone-store">{storeName(right.retailer)}</p>
            <p className="phone-title">{t(right.title, lang)}</p>
            <div className="phone-price">
              {discountPercent(right) > 0 ? <b>-{discountPercent(right)}%</b> : null}
              <strong>{money(currentPrice(right), right.currency)}</strong>
            </div>
            {left?.promoCode ? <span className="phone-code">{left.promoCode}</span> : <span className="phone-code ghost">Open at store</span>}
          </div>
        ) : null}
      </div>
    </section>
  );
}

const copy = {
  title: {
    en: "Get the DealsLooker App",
    es: "Consigue la app de DealsLooker",
    de: "Hol dir die DealsLooker App",
    fr: "Téléchargez l'app DealsLooker",
    it: "Scarica l'app DealsLooker",
    ja: "DealsLookerアプリを入手",
  },
  body: {
    en: "Save more with price-drop alerts, promo codes, and a short list of today's deals on your phone.",
    es: "Ahorra más con avisos de bajada, códigos y una lista corta de las ofertas de hoy en el móvil.",
    de: "Spare mehr mit Preisalarm, Codes und einer kurzen Liste der heutigen Angebote auf dem Handy.",
    fr: "Économisez plus avec des alertes de prix, des codes et une liste courte des offres du jour sur le téléphone.",
    it: "Risparmia di più con avvisi di prezzo, codici e una lista breve delle offerte di oggi sul telefono.",
    ja: "値下げ通知、プロモコード、今日のお得情報をスマホで。",
  },
  note: {
    en: "The app store listing is not live yet. Scan to open Dealslooker on your phone today.",
    es: "Todavía no hay ficha en las tiendas de apps. Escanea para abrir Dealslooker en el móvil.",
    de: "Ein App-Store-Eintrag gibt es noch nicht. Scanne, um Dealslooker jetzt am Handy zu öffnen.",
    fr: "La fiche des stores n'est pas encore en ligne. Scannez pour ouvrir Dealslooker sur le téléphone.",
    it: "La scheda negli store non è ancora online. Inquadra per aprire Dealslooker sul telefono.",
    ja: "アプリストア公開はまだです。QRを読み取ると、今すぐスマホでDealslookerを開けます。",
  },
  scan: {
    en: "Scan to open",
    es: "Escanea para abrir",
    de: "Scannen zum Öffnen",
    fr: "Scanner pour ouvrir",
    it: "Inquadra per aprire",
    ja: "読み取って開く",
  },
  soon: {
    en: "Coming soon",
    es: "Próximamente",
    de: "Demnächst",
    fr: "Bientôt",
    it: "Prossimamente",
    ja: "近日公開",
  },
  today: {
    en: "Today's Top Deals",
    es: "Ofertas de hoy",
    de: "Top-Angebote",
    fr: "Offres du jour",
    it: "Offerte di oggi",
    ja: "今日の特価",
  },
};

function AppleIcon() {
  return (
    <svg width="18" height="22" viewBox="0 0 18 22" fill="currentColor" aria-hidden="true">
      <path d="M14.6 11.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-1-3-.9c-1.5 0-2.9.9-3.7 2.3-1.6 2.8-.4 6.8 1.1 9.1.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-.1 2.9-2.3c1.1-1.3 1.5-2.5 1.5-2.6-.1 0-2.8-1.1-2.8-4.5zM12.3 4.6c.6-.8 1.1-1.9.9-3-.9.1-2 .6-2.6 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2-.5 2.6-1.3z" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" fill="currentColor" aria-hidden="true">
      <path d="M1 1.6v16.8c0 .7.8 1.1 1.4.7l14.2-8.4c.6-.4.6-1.3 0-1.7L2.4.9C1.8.5 1 .9 1 1.6z" />
    </svg>
  );
}

function Mascot() {
  return (
    <svg viewBox="0 0 220 260" role="img" aria-label="">
      <ellipse cx="100" cy="248" rx="54" ry="8" fill="#ececec" />
      <rect x="68" y="176" width="22" height="54" rx="11" fill="#2a2a2a" />
      <rect x="110" y="176" width="22" height="54" rx="11" fill="#2a2a2a" />
      <rect x="62" y="222" width="32" height="14" rx="7" fill="#ff6a1a" />
      <rect x="106" y="222" width="32" height="14" rx="7" fill="#ff6a1a" />
      <ellipse cx="100" cy="86" rx="54" ry="60" fill="#4a2d1c" />
      <ellipse cx="46" cy="98" rx="18" ry="22" fill="#4a2d1c" />
      <ellipse cx="154" cy="98" rx="18" ry="22" fill="#4a2d1c" />
      <ellipse cx="46" cy="100" rx="9" ry="11" fill="#ffd0ad" />
      <ellipse cx="154" cy="100" rx="9" ry="11" fill="#ffd0ad" />
      <path d="M88 34c-4-18 16-26 24-10 4 8-4 16-14 20-2-6-6-10-10-10z" fill="#ff6a1a" />
      <path d="M112 32c10-16 28-8 18 10-8 2-14 8-16 16-4-8-8-18-2-26z" fill="#ff8a3d" />
      <ellipse cx="100" cy="104" rx="40" ry="36" fill="#ffd0ad" />
      <path
        d="M62 90c2-28 26-40 38-40 12 0 36 12 38 40-10-12-20-8-28 2-8-16-16-16-24 0-8-10-18-14-24-2z"
        fill="#5c3824"
      />
      <ellipse cx="78" cy="62" rx="11" ry="6" fill="#6b4630" opacity="0.35" />
      <ellipse cx="84" cy="110" rx="11" ry="13" fill="#fff" />
      <ellipse cx="116" cy="110" rx="11" ry="13" fill="#fff" />
      <circle cx="85" cy="112" r="6.4" fill="#1c1c1c" />
      <circle cx="117" cy="112" r="6.4" fill="#1c1c1c" />
      <circle cx="88" cy="109" r="2.3" fill="#fff" />
      <circle cx="120" cy="109" r="2.3" fill="#fff" />
      <circle cx="82" cy="116" r="1.2" fill="#fff" />
      <circle cx="114" cy="116" r="1.2" fill="#fff" />
      <ellipse cx="72" cy="122" rx="8" ry="4.2" fill="#ff8a7a" opacity="0.5" />
      <ellipse cx="128" cy="122" rx="8" ry="4.2" fill="#ff8a7a" opacity="0.5" />
      <path d="M90 126c6 8 14 8 20 0" fill="none" stroke="#c45a2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M70 140h60c12 0 22 10 22 24v16c0 22-18 32-52 32s-52-10-52-32v-16c0-14 10-24 22-24z" fill="#ff6a1a" />
      <path d="M56 146c-12 8-18 24-10 38 8-12 20-18 30-20" fill="#ffd0ad" />
      <rect x="112" y="146" width="92" height="74" rx="16" fill="#e24f0c" />
      <rect x="116" y="150" width="84" height="66" rx="13" fill="#ff6a1a" />
      <text
        x="158"
        y="180"
        textAnchor="middle"
        fill="#fff"
        fontSize="18"
        fontWeight="800"
        letterSpacing="-0.4"
        fontFamily="Arial Black, Arial, sans-serif"
      >
        Deals
      </text>
      <text
        x="158"
        y="202"
        textAnchor="middle"
        fill="#fff"
        fontSize="18"
        fontWeight="800"
        letterSpacing="-0.4"
        fontFamily="Arial Black, Arial, sans-serif"
      >
        Looker
      </text>
      <path d="M132 148c12-18 32-14 40 8" fill="none" stroke="#ffd0ad" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}
