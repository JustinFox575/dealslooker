import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { getLang, getRegion, t } from "@/lib/i18n";
import { categoryBySlug, dealsForCategory } from "@/lib/queries";

export default async function CategoryPage({ params }: { params: Promise<{ top: string }> }) {
  const { top } = await params;
  const category = categoryBySlug(top);
  if (!category) notFound();
  const lang = await getLang();
  const region = await getRegion();
  return (
    <Feed
      lang={lang}
      title={t(category.name, lang)}
      deals={dealsForCategory(top, undefined, region)}
    />
  );
}
