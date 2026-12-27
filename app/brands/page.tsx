import Link from "next/link";
import { getLang, getRegion, t, ui } from "@/lib/i18n";
import { brandDealCount, brands } from "@/lib/queries";

export const metadata = { title: "Brands" };

export default async function BrandsPage() {
  const lang = await getLang();
  const region = await getRegion();
  return (
    <section className="page">
      <div className="wrap">
        <h1>{t(ui.brands, lang)}</h1>
        <div className="tiles" style={{ marginTop: 16 }}>
          {brands.map((brand) => (
            <Link key={brand.slug} href={`/brand/${brand.slug}`} className="tile">
              <strong>{brand.name}</strong>
              <span className="muted">
                {brand.category} · {brandDealCount(brand.slug, region)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
