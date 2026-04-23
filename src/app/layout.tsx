import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { getSettings } from "../lib/queries";

export const metadata: Metadata = {
  title: "موقع مواطع",
  description: "منصة عربية للمقالات والمعرفة.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();
  const siteName = settings.site_name ?? "موقع مواطع";

  return (
    <html lang="ar" dir="rtl">
      <body>
        <Header siteName={siteName} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
