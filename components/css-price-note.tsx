import { cssCopy, phrase } from "@/lib/locale";
import { isCssRegion } from "@/lib/markets";
import type { Deal, Lang } from "@/lib/types";

export function catalogPriceDate(deal: Deal): string | null {
  const last = deal.priceHistory.at(-1)?.at;
  return last || null;
}

export function CssPriceNote({
  deal,
  lang,
  detail,
}: {
  deal: Deal;
  lang: Lang;
  detail?: boolean;
}) {
  if (!isCssRegion(deal.region)) return null;
  const updated = catalogPriceDate(deal);
  return (
    <p className={detail ? "css-price-note is-detail" : "css-price-note"}>
      {detail ? phrase(lang, cssCopy.priceMayChange) : phrase(lang, cssCopy.cardNote)}
      {detail && updated ? ` ${phrase(lang, cssCopy.updated)} ${updated}.` : null}
    </p>
  );
}
