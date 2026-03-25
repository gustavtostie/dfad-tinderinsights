import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TinderInsights — Politiaksess",
  description: "GDPR-datatransparensportal — Politiets beviseksport",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="no">
      <body>{children}</body>
    </html>
  );
}
