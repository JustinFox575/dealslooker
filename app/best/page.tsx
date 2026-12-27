import Link from "next/link";
import { bestLists } from "@/lib/catalog";
import { shortlistIntro } from "@/lib/editorial";
import { getLang, phrase, t } from "@/lib/i18n";

export async function generateMetadata() {
  const lang = await getLang();
  return {
    title: phrase(lang, shortlistIntro.metaTitle),
    description: phrase(lang, shortlistIntro.description),
  };
}

export default async function BestIndexPage() {
  const lang = await getLang();
  return (
    <section className="page">
      <div className="wrap prose">
        <h1>{phrase(lang, shortlistIntro.title)}</h1>
        <p className="lead">{phrase(lang, shortlistIntro.lead)}</p>
        <div className="tiles">
          {bestLists.map((list) => (
            <Link key={list.slug} href={`/best/${list.slug}`} className="tile">
              <strong>{t(list.title, lang)}</strong>
              <span className="muted">{t(list.description, lang)}</span>
            </Link>
          ))}
        </div>
        <p className="related">
          <Link href="/collections">{lang === "es" ? "Todas las colecciones" : "All collections"}</Link>
          <Link href="/top">{lang === "es" ? "Las mejores de hoy" : "Today's top deals"}</Link>
        </p>
      </div>
    </section>
  );
}
