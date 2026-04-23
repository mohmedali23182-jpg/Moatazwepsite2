import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "لوحة التحكم",
  description: "نظام إدارة المحتوى"
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
