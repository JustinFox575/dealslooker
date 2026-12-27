import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { householdSections } from "@/lib/channels";
import { getLang, getRegion, t } from "@/lib/i18n";
import { byDiscount, filterDeals } from "@/lib/queries";
import type { Deal } from "@/lib/types";

export default async function HouseholdSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const found = householdSections.find((item) => item.slug === section);
  if (!found) notFound();
  const lang = await getLang();
  const region = await getRegion();
  return (
    <Feed
      lang={lang}
      title={t(found.title, lang)}
      blurb={t(found.blurb, lang)}
      deals={byDiscount(filterDeals({ region, household: found.slug as Deal["household"] }))}
    />
  );
}
