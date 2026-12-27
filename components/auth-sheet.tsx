"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { chrome, phrase } from "@/lib/locale";
import type { Lang } from "@/lib/types";

export function AuthSheet({
  lang,
  mode,
  signedIn,
  oauth,
}: {
  lang: Lang;
  mode: "signup" | "login";
  signedIn: boolean;
  oauth: { google: boolean; apple: boolean };
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const signup = mode === "signup";

  function close() {
    if (typeof window !== "undefined" && window.history.length > 1) router.back();
    else router.push("/");
  }

  function more(fromOauth = false) {
    setNote(fromOauth);
    setOpen(true);
  }

  async function social(provider: "google" | "apple") {
    if (!oauth[provider]) {
      more(true);
      return;
    }
    setError("");
    const { error: fail } = await authClient.signIn.social({
      provider,
      callbackURL: "/account",
    });
    if (fail) setError(fail.message || phrase(lang, chrome.authFail));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const result = signup
      ? await authClient.signUp.email({
          email: email.trim(),
          password,
          name: name.trim() || email.trim(),
          callbackURL: "/account",
        })
      : await authClient.signIn.email({
          email: email.trim(),
          password,
          callbackURL: "/account",
        });
    setBusy(false);
    if (result.error) {
      setError(result.error.message || phrase(lang, chrome.authFail));
      return;
    }
    await fetch("/api/session", { method: "DELETE" });
    router.push("/account");
    router.refresh();
  }

  async function signOut() {
    await authClient.signOut();
    await fetch("/api/session", { method: "DELETE" });
    router.refresh();
  }

  const canSubmit = email.trim().includes("@") && password.length >= 8 && (!signup || Boolean(name.trim() || email.trim()));

  return (
    <section className="auth-overlay">
      <div className="auth-sheet">
        <div className="auth-top">
          <Link href="/" className="auth-brand" aria-label="DealsLooker">
            <img src="/logo.webp?v=3" alt="" />
          </Link>
          <button className="auth-close" type="button" onClick={close} aria-label={phrase(lang, chrome.authClose)}>
            <CloseIcon />
          </button>
        </div>

        {signedIn ? (
          <>
            <h1>{phrase(lang, chrome.authSignedIn)}</h1>
            <div className="auth-actions">
              <Link href="/account" className="auth-btn auth-btn-dark">
                {phrase(lang, chrome.authAccount)}
              </Link>
              <button className="auth-btn auth-btn-light" type="button" onClick={signOut}>
                {phrase(lang, chrome.authSignOut)}
              </button>
            </div>
          </>
        ) : (
          <>
            <h1>{phrase(lang, signup ? chrome.authCreate : chrome.authWelcome)}</h1>
            <p className="auth-lead">{phrase(lang, signup ? chrome.authCreateBody : chrome.authWelcomeBody)}</p>
            {signup ? (
              <>
                <p className="auth-proof">{phrase(lang, chrome.authProof)}</p>
                <ul className="auth-perks">
                  <li>
                    <span><BellIcon /></span>
                    {phrase(lang, chrome.authAlert)}
                  </li>
                  <li>
                    <span><GiftIcon /></span>
                    {phrase(lang, chrome.authCode)}
                  </li>
                  <li>
                    <span><SearchIcon /></span>
                    {phrase(lang, chrome.authSave)}
                  </li>
                  <li>
                    <span><BoltIcon /></span>
                    {phrase(lang, chrome.authDrop)}
                  </li>
                </ul>
              </>
            ) : null}

            <div className="auth-actions">
              <button className="auth-btn auth-btn-light" type="button" onClick={() => social("google")}>
                <GoogleIcon />
                {phrase(lang, chrome.authGoogle)}
              </button>
              <button className="auth-btn auth-btn-dark" type="button" onClick={() => social("apple")}>
                <AppleIcon />
                {phrase(lang, chrome.authApple)}
              </button>
            </div>

            <button className={`auth-more${open ? " is-open" : ""}`} type="button" onClick={() => more(false)}>
              {phrase(lang, signup ? chrome.authMore : chrome.authMoreLogin)}
              <ChevronIcon />
            </button>

            {open ? (
              <form className="auth-form" onSubmit={submit}>
                {note && !oauth.google && !oauth.apple ? <p className="auth-note">{phrase(lang, chrome.authOauthNote)}</p> : null}
                {signup ? (
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder={phrase(lang, chrome.authName)}
                    aria-label={phrase(lang, chrome.authName)}
                    autoComplete="name"
                  />
                ) : null}
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={phrase(lang, chrome.authEmail)}
                  aria-label={phrase(lang, chrome.authEmail)}
                  autoComplete="email"
                  required
                />
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={phrase(lang, chrome.authPassword)}
                  aria-label={phrase(lang, chrome.authPassword)}
                  autoComplete={signup ? "new-password" : "current-password"}
                  minLength={8}
                  required
                />
                {error ? <p className="auth-error">{error}</p> : null}
                <button className="auth-btn auth-btn-dark" type="submit" disabled={!canSubmit || busy}>
                  {phrase(lang, chrome.authContinue)}
                </button>
              </form>
            ) : null}

            <p className="auth-switch">
              {phrase(lang, signup ? chrome.authHave : chrome.authNeed)}{" "}
              <Link href={signup ? "/login" : "/signup"}>{phrase(lang, signup ? chrome.login : chrome.signup)}</Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M2 2l10 10M12 2 2 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3 5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13 6 9Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M10 18.5a2 2 0 0 0 4 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function GiftIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="11" width="16" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 11h16M12 11v9M12 11c-3 0-5-3-3.2-4.6C10.2 4.8 12 7 12 11Zm0 0c3 0 5-3 3.2-4.6C13.8 4.8 12 7 12 11Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15.8 15.8 20 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13 3 5.5 13h6L11 21l7.5-10h-6L13 3Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.3-.2-1.9H9v3.6h4.8c-.2 1.1-.8 2-1.8 2.6v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5Z" />
      <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.6-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3C2.4 16.1 5.5 18 9 18Z" />
      <path fill="#FBBC05" d="M3.9 10.7c-.2-.6-.3-1.2-.3-1.7s.1-1.2.3-1.7V5H.9C.3 6.2 0 7.5 0 9s.3 2.8.9 4l3-2.3Z" />
      <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6C13.5.8 11.4 0 9 0 5.5 0 2.4 1.9.9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6Z" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.7 9.4c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.2-2.8.9-3.5.9s-1.8-.8-3-.8C3.2 4.2 1.4 5.3.6 7.1c-1.7 3 .4 7.4 2.1 9.8.8 1.2 1.8 2.5 3.1 2.5 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8 2.2-1.3 3-2.5c1-.1 1.9-1.5 2.4-2.6-5.9-2.2-5-8.7-5.9-9.9ZM10.7 2.9c.7-.8 1.1-1.9 1-3-.9 0-2 .6-2.7 1.4-.6.7-1.2 1.9-1 3 1 .1 2-.5 2.7-1.4Z"
      />
    </svg>
  );
}
