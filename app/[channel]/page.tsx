import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { getChannel } from "@/lib/channels";
import { t, getLang, getRegion } from "@/lib/i18n";
import { byDiscount, filterDeals } from "@/lib/queries";

export async function generateMetadata({ params }: { params: Promise<{ channel: string }> }) {
  const { channel } = await params;
  const found = getChannel(channel);
  if (!found) return {};
  const lang = await getLang();
  return { title: t(found.title, lang) };
}

export default async function ChannelPage({ params }: { params: Promise<{ channel: string }> }) {
  const { channel } = await params;
  const found = getChannel(channel);
  if (!found) notFound();
  const lang = await getLang();
  const region = await getRegion();
  const deals = byDiscount(
    filterDeals({
      region,
      retailer: found.retailer,
      category: found.category,
    }),
  );
  return <Feed lang={lang} title={t(found.title, lang)} deals={deals} />;
}
