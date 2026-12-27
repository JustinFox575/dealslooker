"use client";

import { useRef } from "react";

export function DealRail({ children }: { children: React.ReactNode }) {
  const scroller = useRef<HTMLDivElement>(null);

  function next() {
    const node = scroller.current;
    if (!node) return;
    node.scrollBy({ left: node.clientWidth * 0.82, behavior: "smooth" });
  }

  return (
    <div className="deal-rail-wrap">
      <div className="deal-rail" ref={scroller}>
        {children}
      </div>
      <button type="button" className="deal-rail-next" onClick={next} aria-label="Next deals">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
}
