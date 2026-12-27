import { Feed } from "@/components/feed";
import { getLang, getRegion } from "@/lib/i18n";
import { byHot, filterDeals } from "@/lib/queries";

export const metadata = { title: "Hot" };

export default async function HotPage() {
  const lang = await getLang();
  const region = await getRegion();
  return (
    <Feed
      lang={lang}
      title={lang === "es" ? "Populares ahora" : "Hot right now"}
      blurb={lang === "es" ? "Ordenadas por guardados." : "Sorted by saves."}
      deals={byHot(filterDeals({ region }))}
    />
  );
}
