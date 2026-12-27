"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DealGrid } from "@/components/deal-card";
import { applyDealViewFilters, readDealViewFilters, type DealSort } from "@/lib/filters";
import { currentPrice } from "@/lib/format";
import { categories } from "@/lib/catalog";
import { filterCopy, phrase } from "@/lib/locale";
import type { Deal, Lang } from "@/lib/types";

type OpenPanel = "categories" | "discount" | "price" | "sort" | "all" | null;

export function DealFilters({ deals, lang }: { deals: Deal[]; lang: Lang }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = readDealViewFilters(searchParams);
  const [open, setOpen] = useState<OpenPanel>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const label = (key: keyof typeof filterCopy) => phrase(lang, filterCopy[key]);
  const categoryNames = useMemo(
    () => [...new Set(deals.map((deal) => deal.category))],
    [deals],
  );
  const priceCap = useMemo(() => {
    const highest = deals.reduce((max, deal) => Math.max(max, currentPrice(deal)), 0);
    return Math.max(100, Math.ceil(highest / 10) * 10);
  }, [deals]);
  const visible = applyDealViewFilters(deals, filters);

  function patch(next: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(next)) {
      if (!value) params.delete(key);
      else params.set(key, value);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!barRef.current?.contains(event.target as Node)) setOpen(null);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const sortChoice =
    filters.sort === "sales"
      ? label("sortSales")
      : filters.sort === "discount"
        ? label("sortDiscount")
        : filters.sort === "price-asc"
          ? label("priceAsc")
          : filters.sort === "price-desc"
            ? label("priceDesc")
            : filters.sort === "ending"
              ? label("ending")
              : filters.sort === "popular"
                ? label("popular")
                : label("featured");
  const sortLabel = `${label("sort")}: ${sortChoice}`;

  return (
    <>
      <div className="filter-bar" ref={barRef}>
        <button
          type="button"
          className={`filter-pill${filters.promo ? " is-on" : ""}`}
          aria-pressed={filters.promo}
          onClick={() => patch({ promo: filters.promo ? null : "1" })}
        >
          <TicketIcon />
          {label("promo")}
        </button>
        <button
          type="button"
          className={`filter-pill${filters.low ? " is-on" : ""}`}
          aria-pressed={filters.low}
          onClick={() => patch({ low: filters.low ? null : "1" })}
        >
          <StoreIcon />
          {label("low")}
        </button>

        <div className="filter-item">
          <button
            type="button"
            className={`filter-pill has-menu${open === "categories" || filters.category ? " is-on" : ""}`}
            aria-expanded={open === "categories"}
            onClick={() => setOpen(open === "categories" ? null : "categories")}
          >
            <HashIcon />
            {filters.category ? categoryTitle(lang, filters.category) : label("categories")}
          </button>
          {open === "categories" ? (
            <div className="filter-pop">
              <button type="button" className={!filters.category ? "is-active" : undefined} onClick={() => { patch({ cat: null }); setOpen(null); }}>
                {label("allCategories")}
              </button>
              {categoryNames.map((name) => (
                <button
                  type="button"
                  key={name}
                  className={filters.category === name ? "is-active" : undefined}
                  onClick={() => { patch({ cat: name }); setOpen(null); }}
                >
                  {categoryTitle(lang, name)}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="filter-item">
          <button
            type="button"
            className={`filter-pill has-menu${open === "discount" || filters.minDiscount ? " is-on" : ""}`}
            aria-expanded={open === "discount"}
            onClick={() => setOpen(open === "discount" ? null : "discount")}
          >
            <PercentIcon />
            {label("discount")}
          </button>
          {open === "discount" ? (
            <div className="filter-pop range-pop">
              <div className="range-head">
                <strong>{label("minDiscount")}</strong>
                <button type="button" className="range-reset" onClick={() => patch({ discount: null })}>
                  {label("reset")}
                </button>
              </div>
              <input
                type="range"
                min={0}
                max={90}
                step={5}
                value={filters.minDiscount}
                aria-label={label("minDiscount")}
                onChange={(event) => patch({ discount: event.target.value === "0" ? null : event.target.value })}
              />
              <div className="range-value">{filters.minDiscount}%</div>
            </div>
          ) : null}
        </div>

        <div className="filter-item">
          <button
            type="button"
            className={`filter-pill has-menu${open === "price" || filters.minPrice || filters.maxPrice ? " is-on" : ""}`}
            aria-expanded={open === "price"}
            onClick={() => setOpen(open === "price" ? null : "price")}
          >
            <TagIcon />
            {label("price")}
          </button>
          {open === "price" ? (
            <div className="filter-pop range-pop">
              <div className="range-head">
                <strong>{label("price")}</strong>
                <button type="button" className="range-reset" onClick={() => patch({ min: null, max: null })}>
                  {label("reset")}
                </button>
              </div>
              <label>
                {label("minPrice")}
                <input
                  type="range"
                  min={0}
                  max={priceCap}
                  step={5}
                  value={filters.minPrice}
                  onChange={(event) => patch({ min: event.target.value === "0" ? null : event.target.value })}
                />
                <span className="range-value">${filters.minPrice}</span>
              </label>
              <label>
                {label("maxPrice")}
                <input
                  type="range"
                  min={0}
                  max={priceCap}
                  step={5}
                  value={filters.maxPrice || priceCap}
                  onChange={(event) => {
                    const value = Number(event.target.value);
                    patch({ max: value >= priceCap ? null : String(value) });
                  }}
                />
                <span className="range-value">${filters.maxPrice || priceCap}</span>
              </label>
            </div>
          ) : null}
        </div>

        <div className="filter-item">
          <button
            type="button"
            className={`filter-pill has-menu${open === "sort" || filters.sort !== "featured" ? " is-on" : ""}`}
            aria-expanded={open === "sort"}
            onClick={() => setOpen(open === "sort" ? null : "sort")}
          >
            <SortIcon />
            {sortLabel}
          </button>
          {open === "sort" ? (
            <div className="filter-pop">
              {(
                [
                  ["featured", "featured"],
                  ["sales", "sortSales"],
                  ["discount", "sortDiscount"],
                  ["price-asc", "priceAsc"],
                  ["price-desc", "priceDesc"],
                  ["ending", "ending"],
                  ["popular", "popular"],
                ] as [DealSort, keyof typeof filterCopy][]
              ).map(([id, key]) => (
                <button
                  type="button"
                  key={id}
                  className={filters.sort === id ? "is-active" : undefined}
                  onClick={() => { patch({ sort: id === "featured" ? null : id }); setOpen(null); }}
                >
                  {label(key)}
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="filter-item filter-more">
          <button
            type="button"
            className={`filter-pill filter-cta${open === "all" ? " is-on" : ""}`}
            aria-expanded={open === "all"}
            onClick={() => setOpen(open === "all" ? null : "all")}
          >
            <SlidersIcon />
            {label("filters")}
          </button>
          {open === "all" ? (
            <div className="filter-pop range-pop all-pop">
              <button type="button" className={filters.promo ? "is-active" : undefined} onClick={() => patch({ promo: filters.promo ? null : "1" })}>
                {label("promo")}
              </button>
              <button type="button" className={filters.low ? "is-active" : undefined} onClick={() => patch({ low: filters.low ? null : "1" })}>
                {label("low")}
              </button>
              <div className="range-head">
                <strong>{label("minDiscount")}</strong>
                <button type="button" className="range-reset" onClick={() => patch({ discount: null })}>
                  {label("reset")}
                </button>
              </div>
              <input
                type="range"
                min={0}
                max={90}
                step={5}
                value={filters.minDiscount}
                onChange={(event) => patch({ discount: event.target.value === "0" ? null : event.target.value })}
              />
              <div className="range-value">{filters.minDiscount}%</div>
            </div>
          ) : null}
        </div>
      </div>
      <DealGrid deals={visible} lang={lang} />
    </>
  );
}

function categoryTitle(lang: Lang, name: string) {
  const found = categories.find((category) => category.name.en === name);
  return found ? phrase(lang, found.name) : name;
}

function TicketIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3.5 9.5V7a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v2.5a2 2 0 0 0 0 5V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-2.5a2 2 0 0 0 0-5Z" />
      <path d="M9 7v10" strokeDasharray="2 2" />
    </svg>
  );
}

function StoreIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 10.5 5.2 6.8A2 2 0 0 1 7.1 5.5h9.8a2 2 0 0 1 1.9 1.3L20 10.5" />
      <path d="M4 10.5h2.4a2 2 0 0 1 2 1.2 2.2 2.2 0 0 0 4 0 2 2 0 0 1 2-1.2H20" />
      <path d="M5.2 10.5V18a1.5 1.5 0 0 0 1.5 1.5h10.6A1.5 1.5 0 0 0 18.8 18v-7.5" />
    </svg>
  );
}

function HashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M9 4 7 20M17 4l-2 16M4 9h16M3.5 15h16" />
    </svg>
  );
}

function PercentIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="7.5" cy="7.5" r="2.2" />
      <circle cx="16.5" cy="16.5" r="2.2" />
      <path d="M17.5 6 6.5 18" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M3.8 13.2 12 5h6.5A2.5 2.5 0 0 1 21 7.5V14l-8.2 8.2a2 2 0 0 1-2.8 0L3.8 16a2 2 0 0 1 0-2.8Z" />
      <circle cx="16.2" cy="9.2" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SortIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M8 5v14M8 5 5 8M8 5l3 3M16 19V5M16 19l-3-3M16 19l3-3" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
      <circle cx="8" cy="7" r="1.6" fill="currentColor" />
      <circle cx="15" cy="12" r="1.6" fill="currentColor" />
      <circle cx="10" cy="17" r="1.6" fill="currentColor" />
    </svg>
  );
}
