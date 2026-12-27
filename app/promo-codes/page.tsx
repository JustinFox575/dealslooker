import { Feed } from "@/components/feed";
import { getLang, getRegion } from "@/lib/i18n";
import { chrome, phrase } from "@/lib/locale";
import { bySales, filterDeals } from "@/lib/queries";

export const metadata = { title: "Promo codes" };

export default async function PromoPage() {
  const lang = await getLang();
  const region = await getRegion();
  return (
    <Feed
      lang={lang}
      title={phrase(lang, chrome.promoCodes)}
      blurb={phrase(lang, {
        en: "Deals in this catalog with a typed promo code or an Amazon coupon.",
        es: "Ofertas de este catálogo con un código promo o un cupón de Amazon.",
        de: "Angebote in diesem Katalog mit Aktionscode oder Amazon-Coupon.",
        fr: "Offres de ce catalogue avec un code promo ou un coupon Amazon.",
        it: "Offerte di questo catalogo con un codice promo o un coupon Amazon.",
        ja: "プロモコードまたはAmazonクーポン付きの商品。",
      })}
      deals={bySales(filterDeals({ region, promoOnly: true }))}
    />
  );
}
