import Link from "next/link";
import { getLang, phrase } from "@/lib/i18n";
import type { StoryPage } from "@/lib/editorial";

export async function Story({ page }: { page: StoryPage }) {
  const lang = await getLang();
  return (
    <article className="page">
      <div className="wrap prose">
        <h1>{phrase(lang, page.title)}</h1>
        <p className="lead">{phrase(lang, page.lead)}</p>
        {page.sections.map((section) => (
          <section key={section.heading.en}>
            <h2>{phrase(lang, section.heading)}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.en}>{phrase(lang, paragraph)}</p>
            ))}
            {section.items ? (
              <ul>
                {section.items.map((item) => (
                  <li key={item.en}>{phrase(lang, item)}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        {page.links?.length ? (
          <p className="related">
            {page.links.map((item) => (
              <Link key={item.href} href={item.href}>
                {phrase(lang, item.label)}
              </Link>
            ))}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export async function storyMeta(page: Pick<StoryPage, "title" | "metaTitle" | "description">) {
  const lang = await getLang();
  return {
    title: phrase(lang, page.metaTitle ?? page.title),
    description: phrase(lang, page.description),
  };
}
