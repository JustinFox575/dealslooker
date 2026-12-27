import Link from "next/link";
import { householdSections } from "@/lib/channels";
import { getLang, t } from "@/lib/i18n";

export const metadata = { title: "Household" };

export default async function HouseholdPage() {
  const lang = await getLang();
  return (
    <section className="page">
      <div className="wrap">
        <h1>{lang === "es" ? "Hogar diario" : "Household"}</h1>
        <div className="tiles" style={{ marginTop: 16 }}>
          {householdSections.map((section) => (
            <Link key={section.slug} href={`/household/${section.slug}`} className="tile">
              <strong>{t(section.title, lang)}</strong>
              <span className="muted">{t(section.blurb, lang)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
