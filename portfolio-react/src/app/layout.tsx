import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./components/languageProvider";
import Header from "./components/header";

export const metadata: Metadata = {
  title: "Julia Koszczoł — Graphic Designer",
  description:
    "Portfolio Julii Koszczoł: branding, grafika reklamowa, social media, DTP i ilustracja.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <LanguageProvider>
          <Header />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
