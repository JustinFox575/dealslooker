import Link from "next/link";
import { getLang, phrase } from "@/lib/i18n";
import { faqItems } from "@/lib/editorial";

export async function generateMetadata() {
  const lang = await getLang();
  return {
    title: lang === "es" ? "Preguntas frecuentes" : "FAQ",
    description: phrase(lang, {
      en: "Answers about Dealslooker prices, sample promo codes, shop links, accounts, language, and how to report a wrong price.",
      es: "Respuestas sobre precios, códigos de ejemplo, enlaces a tiendas, cuentas, idioma y cómo avisar de un precio mal puesto.",
    }),
  };
}

export default async function FaqPage() {
  const lang = await getLang();
  const questions = faqItems.map((item) => ({
    "@type": "Question",
    name: phrase(lang, item.q),
    acceptedAnswer: { "@type": "Answer", text: phrase(lang, item.a) },
  }));
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions,
  };
  return (
    <section className="page">
      <div className="wrap prose">
        <h1>{lang === "es" ? "Preguntas sobre Dealslooker" : "Questions about Dealslooker"}</h1>
        <p className="lead">
          {phrase(lang, {
            en: "Short answers to the questions we expect on a deal site: codes, links, accounts, and a price that does not match.",
            es: "Respuestas cortas a lo que suele preguntarse en un sitio de ofertas: códigos, enlaces, cuentas y un precio que no coincide.",
          })}
        </p>
        {faqItems.map((item) => (
          <section key={item.q.en}>
            <h2>{phrase(lang, item.q)}</h2>
            <p>{phrase(lang, item.a)}</p>
          </section>
        ))}
        <p className="related">
          <Link href="/contact">{lang === "es" ? "Escribirnos" : "Contact us"}</Link>
          <Link href="/about">{lang === "es" ? "Sobre el sitio" : "About the site"}</Link>
        </p>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </div>
    </section>
  );
}
