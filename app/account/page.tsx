import Link from "next/link";
import { LoginForm } from "@/components/login-form";
import { getLang, t, ui } from "@/lib/i18n";
import { getCurrentUser } from "@/lib/session";

export const metadata = { title: "Account" };

export default async function AccountPage() {
  const lang = await getLang();
  const user = await getCurrentUser();
  return (
    <section className="page">
      <div className="wrap prose">
        <h1>{t(ui.account, lang)}</h1>
        {user ? (
          <p>
            {lang === "es" ? "Has entrado como" : "Signed in as"} {user.name || user.email}.
            {user.email ? ` ${user.email}` : ""}{" "}
            {lang === "es"
              ? "La cuenta se guarda en el servidor de Dealslooker. Las alertas y los guardados se conectan aquí después."
              : "This account is stored on the Dealslooker server. Saves and alerts attach here next."}
          </p>
        ) : (
          <p>
            <Link href="/login">{t(ui.login, lang)}</Link>
          </p>
        )}
        <LoginForm signedIn={Boolean(user)} />
      </div>
    </section>
  );
}
