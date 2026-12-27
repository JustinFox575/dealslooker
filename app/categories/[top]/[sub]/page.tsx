import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { getLang, getRegion, t } from "@/lib/i18n";
import { categoryBySlug, dealsForCategory } from "@/lib/queries";

export default async function SubcategoryPage({
  params,
}: {
  params: Promise<{ top: string; sub: string }>;
}) {
  const { top, sub } = await params;
  const category = categoryBySlug(top);
  const child = category?.subs.find((item) => item.slug === sub);
  if (!category || !child) notFound();
  const lang = await getLang();
  const region = await getRegion();
  return (
    <Feed
      lang={lang}
      title={t(child.name, lang)}
      blurb={t(category.name, lang)}
      deals={dealsForCategory(top, sub, region)}
    />
  );
}
