import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { getLang, getRegion, t } from "@/lib/i18n";
import { dealsForCollection, getCollection } from "@/lib/queries";

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();
  const lang = await getLang();
  const region = await getRegion();
  return (
    <Feed
      lang={lang}
      title={t(collection.title, lang)}
      blurb={t(collection.blurb, lang)}
      deals={dealsForCollection(collection, region)}
    />
  );
}
