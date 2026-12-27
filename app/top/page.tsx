import { Feed } from "@/components/feed";
import { getLang, getRegion } from "@/lib/i18n";
import { chrome, phrase } from "@/lib/locale";
import { amazonBestSellers, byDiscount, filterDeals } from "@/lib/queries";

export const metadata = { title: "Top" };

export default async function TopPage() {
  const lang = await getLang();
  const region = await getRegion();
  const catalog = filterDeals({ region });
  const leaders = amazonBestSellers(catalog, 16, region);
  const used = new Set(leaders.map((deal) => deal.id));
  const rest = byDiscount(catalog).filter((deal) => !used.has(deal.id));
  return (
    <Feed
      lang={lang}
      title={phrase(lang, chrome.today)}
      blurb={phrase(lang, {
        en: "Best-selling Amazon picks in this catalog, one per category first.",
        es: "Los más vendidos de Amazon en este catálogo, uno por categoría primero.",
        de: "Meistverkaufte Amazon-Picks in diesem Katalog, zuerst eine pro Kategorie.",
        fr: "Meilleures ventes Amazon de ce catalogue, une par catégorie d’abord.",
        it: "I più venduti Amazon di questo catalogo, uno per categoria prima.",
        ja: "このカタログ内のAmazon売れ筋を、カテゴリーごとに先頭に並べています。",
      })}
      deals={[...leaders, ...rest].slice(0, 48)}
    />
  );
}
