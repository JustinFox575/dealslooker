import { AuthSheet } from "@/components/auth-sheet";
import { oauthProviders } from "@/lib/auth";
import { getLang } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/session";

export const metadata = { title: "Sign up" };

export default async function SignupPage() {
  const lang = await getLang();
  const user = await getCurrentUser();
  return <AuthSheet lang={lang} mode="signup" signedIn={Boolean(user)} oauth={oauthProviders} />;
}
