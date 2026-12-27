import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { categories } from "@/lib/catalog";
import { getLang, getRegion } from "@/lib/i18n";
import { bySales, filterDeals } from "@/lib/queries";

export function generateStaticParams() {
  return categories.map((category) => ({ topic: category.slug }));
}

export default async function PromoTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const category = categories.find((item) => item.slug === topic);
  if (!category) notFound();
  const lang = await getLang();
  const region = await getRegion();
  return (
    <Feed
      lang={lang}
      title={lang === "es" ? `Códigos · ${category.name.es}` : `Codes · ${category.name.en}`}
      deals={bySales(filterDeals({ region, category: category.name.en, promoOnly: true }))}
    />
  );
}
