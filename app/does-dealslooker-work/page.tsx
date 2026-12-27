import Link from "next/link";
import { places } from "@/lib/catalog";
import { coverageIntro } from "@/lib/editorial";
import { getLang, phrase, t } from "@/lib/i18n";

export async function generateMetadata() {
  const lang = await getLang();
  return {
    title: phrase(lang, coverageIntro.metaTitle),
    description: phrase(lang, coverageIntro.description),
  };
}

export default async function CoveragePage() {
  const lang = await getLang();
  const countries = places.filter((place) => place.kind === "country");
  const stores = places.filter((place) => place.kind === "store");
  return (
    <section className="page">
      <div className="wrap prose">
        <h1>{phrase(lang, coverageIntro.title)}</h1>
        <p className="lead">{phrase(lang, coverageIntro.lead)}</p>
        <h2>{lang === "es" ? "Países" : "Countries"}</h2>
        <p>
          {phrase(lang, {
            en: "The header region changes the flag. These notes say what that means for the prices you are reading.",
            es: "La región de la cabecera cambia la bandera. Estas notas dicen qué significa eso para los precios que estás leyendo.",
          })}
        </p>
        <div className="tiles">
          {countries.map((place) => (
            <Link key={place.slug} href={`/does-dealslooker-work/${place.slug}`} className="tile">
              <strong>{t(place.title, lang)}</strong>
              <span className="muted">{lang === "es" ? "Nota de país" : "Country note"}</span>
            </Link>
          ))}
        </div>
        <h2>{lang === "es" ? "Tiendas" : "Stores"}</h2>
        <p>
          {phrase(lang, {
            en: "Each store page is the live list for that retailer. The note explains where the shop link sends you.",
            es: "Cada página de tienda es la lista viva de ese comercio. La nota explica a dónde te manda el enlace.",
          })}
        </p>
        <div className="tiles">
          {stores.map((place) => (
            <Link key={place.slug} href={`/does-dealslooker-work/${place.slug}`} className="tile">
              <strong>{t(place.title, lang)}</strong>
              <span className="muted">{lang === "es" ? "Nota de tienda" : "Store note"}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
