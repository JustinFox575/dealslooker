"use client";

import { useRouter } from "next/navigation";
import type { Lang } from "@/lib/types";

export function LangToggle({ lang }: { lang: Lang }) {
  const router = useRouter();

  function choose(next: Lang) {
    document.cookie = `dl_lang=${next}; path=/; max-age=31536000`;
    router.refresh();
  }

  return (
    <details className="locale">
      <summary aria-label="Language">
        <UsFlag />
        <span>US</span>
        <Caret />
      </summary>
      <div className="locale-panel">
        <button type="button" data-active={lang === "en"} onClick={() => choose("en")}>
          English
        </button>
        <button type="button" data-active={lang === "es"} onClick={() => choose("es")}>
          Español
        </button>
      </div>
    </details>
  );
}

function UsFlag() {
  const stripe = 16 / 13;
  return (
    <svg className="locale-flag" width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
      <defs>
        <clipPath id="us-flag-clip">
          <rect width="22" height="16" rx="3.2" />
        </clipPath>
      </defs>
      <g clipPath="url(#us-flag-clip)">
        <rect width="22" height="16" fill="#fff" />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} y={i * stripe * 2} width="22" height={stripe} fill="#bf0a30" />
        ))}
        <rect width="9.4" height={stripe * 7} fill="#002868" />
        {Array.from({ length: 9 }, (_, i) => (
          <circle
            key={i}
            cx={1.15 + (i % 3) * 2.7}
            cy={1.15 + Math.floor(i / 3) * 1.7}
            r="0.45"
            fill="#fff"
          />
        ))}
      </g>
    </svg>
  );
}

function Caret() {
  return (
    <svg className="locale-caret" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
