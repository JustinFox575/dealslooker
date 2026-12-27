import { ProductImage } from "@/components/product-image";
import { t } from "@/lib/locale";
import type { Deal, Guide, Lang } from "@/lib/types";

export function GuideHero({ guide, deals, lang }: { guide: Guide; deals: Deal[]; lang: Lang }) {
  const photos = deals.filter((deal) => deal.image).slice(0, 6);
  return (
    <div className="guide-hero">
      <div className="guide-hero-copy">
        {guide.kicker ? <p>{t(guide.kicker, lang)}</p> : null}
        <h2>{guide.heroTitle ? t(guide.heroTitle, lang) : t(guide.title, lang)}</h2>
      </div>
      <div className="guide-hero-still" aria-hidden="true">
        {photos.map((deal) => (
          <span key={deal.id} className="guide-hero-photo">
            <ProductImage src={deal.image!} sizes="220px" />
          </span>
        ))}
      </div>
    </div>
  );
}
