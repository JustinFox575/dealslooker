"use client";

import { useState } from "react";

export function PromoReveal({ code, label }: { code: string; label: string }) {
  const [open, setOpen] = useState(false);
  if (!open) {
    return (
      <button type="button" className="ghost" onClick={() => setOpen(true)}>
        {label}
      </button>
    );
  }
  return <span className="pill">{code}</span>;
}
