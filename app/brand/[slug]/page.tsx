import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { getLang, getRegion } from "@/lib/i18n";
import { byDiscount, filterDeals, getBrand } from "@/lib/queries";

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const region = await getRegion();
  const brand = getBrand(slug, region);
  if (!brand) notFound();
  const lang = await getLang();
  return (
    <Feed
      lang={lang}
      title={brand.name}
      blurb={brand.category}
      deals={byDiscount(filterDeals({ region, brandSlug: brand.slug }))}
    />
  );
}
