import Link from "next/link";
import { CssPriceNote } from "@/components/css-price-note";
import { ProductImage } from "@/components/product-image";
import { compactCount, currentPrice, discountPercent, money, storeName } from "@/lib/format";
import { t, ui } from "@/lib/locale";
import type { Deal, Lang } from "@/lib/types";

export function DealCard({
  deal,
  lang,
  rank,
}: {
  deal: Deal;
  lang: Lang;
  rank?: number;
}) {
  const current = currentPrice(deal);
  const percent = discountPercent(deal);
  const saves = deal.likes || deal.ratingsCount;
  return (
    <article className="card">
      <Link href={`/dp/${deal.asin}`} className="swatch">
        {deal.image ? <ProductImage src={deal.image} /> : <span className="swatch-fallback" style={{ background: deal.accent }} />}
        {rank && rank <= 5 ? <RankMedal rank={rank} /> : null}
        {saves ? (
          <span className="heart">
            <HeartIcon />
            {compactCount(saves)}
          </span>
        ) : null}
      </Link>
      <div className="body">
        <Link href={`/dp/${deal.asin}`}>
          <h2>{t(deal.title, lang)}</h2>
        </Link>
        <div className="badge-row">
          {percent > 0 ? <span className="badge discount">-{percent}%</span> : null}
          {deal.promoCode ? <span className="badge promo">{t(ui.promoBadge, lang)}</span> : null}
          {!deal.promoCode && deal.coupon ? <span className="badge coupon">{t(ui.couponBadge, lang)} {deal.coupon}</span> : null}
        </div>
        <div className="price-row">
          <span className="price">{money(current, deal.currency)}</span>
          {deal.listPrice > current ? <span className="was">{money(deal.listPrice, deal.currency)}</span> : null}
        </div>
        <CssPriceNote deal={deal} lang={lang} />
        <p className="store">{storeName(deal.retailer)}</p>
      </div>
    </article>
  );
}

export function DealGrid({
  deals,
  lang,
  ranked,
}: {
  deals: Deal[];
  lang: Lang;
  ranked?: boolean;
}) {
  if (deals.length === 0) {
    return <p className="notice">{t(ui.empty, lang)}</p>;
  }
  return (
    <div className="grid">
      {deals.map((deal, index) => (
        <DealCard key={deal.id} deal={deal} lang={lang} rank={ranked ? index + 1 : undefined} />
      ))}
    </div>
  );
}

function RankMedal({ rank }: { rank: number }) {
  const tone = rank === 1 ? "gold" : rank === 2 ? "silver" : rank === 3 ? "bronze" : rank === 4 ? "blue" : "lilac";
  return (
    <span className={`rank-dot is-${tone}`} aria-label={`Rank ${rank}`}>
      {rank}
    </span>
  );
}

function HeartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20s-7.2-4.35-9.6-8.4C.6 8.7 2.1 5 5.6 5c1.9 0 3.3 1.1 4.4 2.6C11.1 6.1 12.5 5 14.4 5c3.5 0 5 3.7 3.2 6.6C19.2 15.65 12 20 12 20z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
