import Link from "next/link";
import { notFound } from "next/navigation";
import { getLang, phrase, t } from "@/lib/i18n";
import { getPlace } from "@/lib/queries";

export async function generateMetadata({ params }: { params: Promise<{ place: string }> }) {
  const { place } = await params;
  const found = getPlace(place);
  const lang = await getLang();
  if (!found) return { title: "Where it works" };
  return {
    title: t(found.title, lang),
    description: t(found.body, lang),
  };
}

export default async function PlacePage({ params }: { params: Promise<{ place: string }> }) {
  const { place } = await params;
  const found = getPlace(place);
  if (!found) notFound();
  const lang = await getLang();
  return (
    <article className="page">
      <div className="wrap prose">
        <h1>{phrase(lang, { en: `Dealslooker in ${found.title.en}`, es: `Dealslooker en ${found.title.es}` })}</h1>
        <p className="lead">{t(found.body, lang)}</p>
        <p className="related">
          {found.kind === "store" ? (
            <Link href={`/${found.slug}`}>{phrase(lang, { en: `Browse ${found.title.en}`, es: `Ver ${found.title.es}` })}</Link>
          ) : (
            <Link href="/top">{phrase(lang, { en: "Today's top deals", es: "Las mejores de hoy" })}</Link>
          )}
          <Link href="/does-dealslooker-work">{phrase(lang, { en: "All places", es: "Todos los lugares" })}</Link>
        </p>
      </div>
    </article>
  );
}
