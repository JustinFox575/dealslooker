import Link from "next/link";
import { collections } from "@/lib/catalog";
import { getLang, getRegion, t, ui } from "@/lib/i18n";
import { dealsForCollection } from "@/lib/queries";

export const metadata = { title: "Collections" };

export default async function CollectionsPage() {
  const lang = await getLang();
  const region = await getRegion();
  return (
    <section className="page">
      <div className="wrap">
        <h1>{t(ui.collections, lang)}</h1>
        <div className="tiles" style={{ marginTop: 16 }}>
          {collections.map((collection) => (
            <Link key={collection.slug} href={`/collections/${collection.slug}`} className="tile">
              <span className="pill" style={{ alignSelf: "flex-start" }}>
                {t(collection.badge, lang)}
              </span>
              <strong>{t(collection.title, lang)}</strong>
              <span className="muted">
                {t(collection.blurb, lang)} · {dealsForCollection(collection, region).length}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
