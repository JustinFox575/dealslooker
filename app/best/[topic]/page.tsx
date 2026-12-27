import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { getLang, getRegion, t } from "@/lib/i18n";
import { dealsForBest, getBest } from "@/lib/queries";

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const list = getBest(topic);
  const lang = await getLang();
  if (!list) return { title: "Shortlists" };
  return {
    title: t(list.title, lang),
    description: t(list.description, lang),
  };
}

export default async function BestPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const list = getBest(topic);
  if (!list) notFound();
  const lang = await getLang();
  const region = await getRegion();
  return (
    <Feed
      lang={lang}
      title={t(list.title, lang)}
      blurb={t(list.description, lang)}
      deals={dealsForBest(list, region)}
    />
  );
}
