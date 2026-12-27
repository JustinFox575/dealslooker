import Link from "next/link";
import { notFound } from "next/navigation";
import { CssPriceNote } from "@/components/css-price-note";
import { DealGrid } from "@/components/deal-card";
import { ProductImage } from "@/components/product-image";
import { PromoReveal } from "@/components/promo-reveal";
import { ReportForm } from "@/components/report-form";
import { VerifyForm } from "@/components/verify-form";
import { count, currentPrice, discountPercent, money, shopUrl } from "@/lib/format";
import { getLang, getRegion, t, ui } from "@/lib/i18n";
import { getBrand, getDeal, similarDeals } from "@/lib/queries";

export default async function DealPage({ params }: { params: Promise<{ asin: string }> }) {
  const { asin } = await params;
  const region = await getRegion();
  const deal = getDeal(asin, region);
  if (!deal) notFound();
  const lang = await getLang();
  const brand = getBrand(deal.brandSlug, region);
  const current = currentPrice(deal);
  const percent = discountPercent(deal);
  const related = similarDeals(deal);

  return (
    <section className="page">
      <div className="wrap">
        <div className="detail">
          <div className="swatch" style={deal.image ? undefined : { background: deal.accent }}>
            {deal.image ? <ProductImage src={deal.image} sizes="280px" priority /> : null}
          </div>
          <div>
            <p className="meta">
              <Link href={`/${deal.retailer}`}>{deal.retailer}</Link>
              {" · "}
              {brand ? <Link href={`/brand/${brand.slug}`}>{brand.name}</Link> : deal.brandSlug}
            </p>
            <h1>{t(deal.title, lang)}</h1>
            <p>{t(deal.summary, lang)}</p>
            <div className="price-row">
              <div className="price">{money(current, deal.currency)}</div>
              <div className="sale">
                {percent}% {t(ui.off, lang)}
              </div>
            </div>
            <p className="was">
              {t(ui.was, lang)} {money(deal.listPrice, deal.currency)}
            </p>
            <CssPriceNote deal={deal} lang={lang} detail />
            <p className="meta">
              {deal.rating} · {count(deal.ratingsCount)} · {count(deal.boughtPastMonth)}{" "}
              {t(ui.sold, lang)} · {t(ui.ends, lang)} {deal.endsAt}
            </p>
            <div className="actions">
              {deal.promoCode ? <PromoReveal code={deal.promoCode} label={t(ui.reveal, lang)} /> : null}
              {!deal.promoCode && deal.coupon ? (
                <span className="pill">
                  {t(ui.amazonCoupon, lang)} {deal.coupon}
                </span>
              ) : null}
              {deal.lowest90Days ? <span className="pill">{t(ui.low, lang)}</span> : null}
              <a className="primary" href={shopUrl(deal)} rel="sponsored nofollow">
                {t(ui.shop, lang)}
              </a>
            </div>
            <h2 style={{ marginTop: 28 }}>{t(ui.history, lang)}</h2>
            <table>
              <thead>
                <tr>
                  <th>{lang === "es" ? "Fecha" : "Date"}</th>
                  <th>{lang === "es" ? "Precio" : "Price"}</th>
                </tr>
              </thead>
              <tbody>
                {deal.priceHistory.map((point) => (
                  <tr key={point.at}>
                    <td>{point.at}</td>
                    <td>{money(point.price, deal.currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <VerifyForm asin={deal.asin} />
            <ReportForm asin={deal.asin} label={t(ui.report, lang)} />
          </div>
        </div>
        <div className="section-title">
          <h2>{t(ui.similar, lang)}</h2>
        </div>
        <DealGrid deals={related} lang={lang} />
      </div>
    </section>
  );
}
