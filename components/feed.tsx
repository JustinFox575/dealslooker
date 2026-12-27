import { Suspense } from "react";
import { DealFilters } from "@/components/deal-filters";
import { t } from "@/lib/locale";
import type { Copy, Deal, Lang } from "@/lib/types";

export function Feed({
  title,
  blurb,
  deals,
  lang,
}: {
  title: string;
  blurb?: string;
  deals: Deal[];
  lang: Lang;
}) {
  return (
    <section className="page feed-page">
      <div className="wrap">
        <h1 className="feed-title">{title}</h1>
        {blurb ? <p className="feed-blurb">{blurb}</p> : null}
        <Suspense fallback={<div className="filter-bar" />}>
          <DealFilters deals={deals} lang={lang} />
        </Suspense>
      </div>
    </section>
  );
}

export function CopyTitle({ copy, lang }: { copy: Copy; lang: Lang }) {
  return t(copy, lang);
}
