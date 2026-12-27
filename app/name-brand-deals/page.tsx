import { Feed } from "@/components/feed";
import { getLang, getRegion } from "@/lib/i18n";
import { byDiscount, filterDeals } from "@/lib/queries";

export const metadata = { title: "Name brands" };

export default async function NameBrandPage() {
  const lang = await getLang();
  const region = await getRegion();
  return (
    <Feed
      lang={lang}
      title={lang === "es" ? "Marcas conocidas" : "Name brand deals"}
      blurb={lang === "es" ? "Filas marcadas como marca en el catálogo." : "Rows flagged as name brand in the catalog."}
      deals={byDiscount(filterDeals({ region, nameBrand: true }))}
    />
  );
}
