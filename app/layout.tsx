import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getLang, getRegion } from "@/lib/i18n";
import { isCssRegion } from "@/lib/markets";
import { getCurrentUser } from "@/lib/session";
import "./globals.css";

const display = Inter({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "Dealslooker",
    template: "%s · Dealslooker",
  },
  description: "A deals catalog with checked prices, codes, collections, and guides.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  const region = await getRegion();
  const user = await getCurrentUser();
  return (
    <html
      lang={lang}
      className={display.variable}
      data-region={region}
      data-css={isCssRegion(region) ? "eu" : undefined}
    >
      <body>
        <SiteHeader lang={lang} region={region} user={user} />
        <main>{children}</main>
        <SiteFooter lang={lang} region={region} />
      </body>
    </html>
  );
}
