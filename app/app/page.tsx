import { AppPromo } from "@/components/app-promo";
import { getLang, getRegion } from "@/lib/i18n";
import { appPage } from "@/lib/editorial";
import { storyMeta } from "@/components/story";
import { byDiscount, filterDeals } from "@/lib/queries";

export async function generateMetadata() {
  return storyMeta(appPage);
}

export default async function AppPage() {
  const lang = await getLang();
  const region = await getRegion();
  const deals = byDiscount(filterDeals({ region })).slice(0, 4);
  return (
    <section className="page app-landing">
      <AppPromo deals={deals} lang={lang} />
    </section>
  );
}
