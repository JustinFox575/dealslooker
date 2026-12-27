import Link from "next/link";
import { guideTopics } from "@/lib/guide-topics";
import { phrase } from "@/lib/locale";
import type { Lang } from "@/lib/types";

export function GuideSubnav({ lang, active }: { lang: Lang; active?: string }) {
  const current = active || "all";
  return (
    <nav className="guide-subnav" aria-label="Shopping guides">
      <div className="guide-subnav-inner">
        {guideTopics.map((topic) => (
          <Link key={topic.id} href={topic.href} className={current === topic.id ? "is-on" : ""}>
            {phrase(lang, topic.label)}
          </Link>
        ))}
      </div>
    </nav>
  );
}
