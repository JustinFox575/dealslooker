import Link from "next/link";
import { categories } from "@/lib/catalog";
import { getLang, t, ui } from "@/lib/i18n";

export const metadata = { title: "Categories" };

export default async function CategoriesPage() {
  const lang = await getLang();
  return (
    <section className="page">
      <div className="wrap">
        <h1>{t(ui.categories, lang)}</h1>
        <div className="tiles" style={{ marginTop: 16 }}>
          {categories.map((category) => (
            <div key={category.slug} className="tile">
              <Link href={`/categories/${category.slug}`}>
                <strong>{t(category.name, lang)}</strong>
              </Link>
              <span className="nav">
                {category.subs.map((sub) => (
                  <Link key={sub.slug} href={`/categories/${category.slug}/${sub.slug}`}>
                    {t(sub.name, lang)}
                  </Link>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
