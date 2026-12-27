"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function LoginForm({ signedIn }: { signedIn: boolean }) {
  const router = useRouter();

  async function signOut() {
    await authClient.signOut();
    await fetch("/api/session", { method: "DELETE" });
    router.refresh();
  }

  if (!signedIn) return null;

  return (
    <button className="ghost" type="button" onClick={signOut}>
      Sign out
    </button>
  );
}
