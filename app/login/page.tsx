import { AuthSheet } from "@/components/auth-sheet";
import { oauthProviders } from "@/lib/auth";
import { getLang } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/session";

export const metadata = { title: "Log in" };

export default async function LoginPage() {
  const lang = await getLang();
  const user = await getCurrentUser();
  return <AuthSheet lang={lang} mode="login" signedIn={Boolean(user)} oauth={oauthProviders} />;
}
