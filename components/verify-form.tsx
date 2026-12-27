"use client";

import { useState } from "react";

export function VerifyForm({ asin }: { asin: string }) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/verify-promo", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ asin, code }),
    });
    const body = await response.json();
    setStatus(body.message ?? "");
  }

  return (
    <form className="filters" onSubmit={submit}>
      <input
        value={code}
        onChange={(event) => setCode(event.target.value)}
        placeholder="LOOKER10"
        aria-label="Promo code"
      />
      <button className="ghost" type="submit">
        Check code
      </button>
      {status ? <span className="notice">{status}</span> : null}
    </form>
  );
}
