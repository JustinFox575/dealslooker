"use client";

import { useState } from "react";

export function ReportForm({ asin, label }: { asin: string; label: string }) {
  const [note, setNote] = useState("");
  const [status, setStatus] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const response = await fetch("/api/report-deal", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ asin, note }),
    });
    const body = await response.json();
    setStatus(body.message ?? "");
  }

  return (
    <form className="stack" onSubmit={submit} style={{ display: "grid", gap: 8, marginTop: 16 }}>
      <textarea
        value={note}
        onChange={(event) => setNote(event.target.value)}
        rows={3}
        placeholder={label}
        required
      />
      <button className="ghost" type="submit">
        {label}
      </button>
      {status ? <p className="notice">{status}</p> : null}
    </form>
  );
}
