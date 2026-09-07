"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./languageProvider";

export default function Header() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLang();

  if (pathname === "/") return null;

  const t =
    lang === "pl"
      ? { home: "Główna", projects: "Projekty" }
      : { home: "Home", projects: "Projects" };

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.07] bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link href="/" className="group min-w-0">
          <span className="block truncate text-sm font-bold tracking-tight text-black sm:text-base">
            Julia Koszczoł
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-slate-400 sm:block">
            Graphic Designer
          </span>
        </Link>

        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/"
            className={`text-sm font-medium transition hover:text-[#006970] ${
              pathname === "/" ? "text-black/35" : "text-slate-700"
            }`}
          >
            {t.home}
          </Link>
          <Link
            href="/projects"
            className={`text-sm font-medium transition hover:text-[#006970] ${
              pathname === "/projects" ? "text-black/35" : "text-slate-700"
            }`}
          >
            {t.projects}
          </Link>
          <button
            type="button"
            onClick={toggleLang}
            className="rounded-full border border-black/10 px-3 py-2 text-xs font-bold transition hover:border-[#006970] hover:text-[#006970]"
            aria-label="Toggle language"
          >
            {lang.toUpperCase()}
          </button>
        </div>
      </nav>
    </header>
  );
}
