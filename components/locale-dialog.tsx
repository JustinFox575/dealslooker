"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { dialogCopy, getRegionById, languageOptions, phrase, regionUrl, regions, type RegionId } from "@/lib/locale";
import type { Lang } from "@/lib/types";

export function LocaleButton({ lang, region }: { lang: Lang; region: RegionId }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [draftRegion, setDraftRegion] = useState<RegionId>(region);
  const [draftLang, setDraftLang] = useState<Lang>(lang);
  const current = getRegionById(region);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function openDialog() {
    setDraftRegion(region);
    setDraftLang(lang);
    setOpen(true);
  }

  function commit() {
    const next = regionUrl(draftRegion, window.location.href);
    const here = new URL(window.location.href);
    if (next.hostname === here.hostname) {
      document.cookie = `dl_lang=${draftLang}; path=/; max-age=31536000`;
      document.cookie = `dl_region=${draftRegion}; path=/; max-age=31536000`;
      setOpen(false);
      router.refresh();
      return;
    }
    next.searchParams.set("lang", draftLang);
    window.location.assign(next.toString());
  }

  return (
    <>
      <button type="button" className="locale-trigger" aria-haspopup="dialog" aria-expanded={open} onClick={openDialog}>
        <span className="flag-badge" aria-hidden="true">
          {current.flag}
        </span>
        <span>{current.code}</span>
        <Caret />
      </button>
      {open ? (
        <div className="locale-modal" onClick={() => setOpen(false)}>
          <div
            className="locale-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="locale-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button type="button" className="locale-close" aria-label={phrase(lang, dialogCopy.close)} onClick={() => setOpen(false)}>
              ×
            </button>
            <h2 id="locale-title">{phrase(lang, dialogCopy.title)}</h2>
            <p>{phrase(lang, dialogCopy.subtitle)}</p>
            <div className="region-grid">
              {regions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="region-card"
                  data-active={item.id === draftRegion}
                  onClick={() => setDraftRegion(item.id)}
                >
                  {item.id === draftRegion ? <Check /> : null}
                  <span className="region-flag" aria-hidden="true">
                    {item.flag}
                  </span>
                  <span>{phrase(lang, item.name)}</span>
                </button>
              ))}
            </div>
            <h3>{phrase(lang, dialogCopy.language)}</h3>
            <div className="language-grid">
              {languageOptions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="language-card"
                  data-active={item.id === draftLang}
                  onClick={() => setDraftLang(item.id)}
                >
                  {item.label}
                  {item.id === draftLang ? <Check /> : null}
                </button>
              ))}
            </div>
            <div className="locale-actions">
              <button type="button" className="locale-cancel" onClick={() => setOpen(false)}>
                {phrase(lang, dialogCopy.cancel)}
              </button>
              <button type="button" className="locale-save" onClick={commit}>
                {phrase(lang, dialogCopy.save)}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function Caret() {
  return (
    <svg className="locale-caret" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Check() {
  return (
    <svg className="locale-check" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3.5 8.2 6.4 11 12.5 4.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
