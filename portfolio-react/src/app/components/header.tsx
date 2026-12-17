"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./languageProvider";

export default function Header() {
  const pathname = usePathname();
  const { lang, toggleLang } = useLang();

  if (pathname === "/") return null;

  const links = lang === "pl"
    ? [
        { href: "/", label: "Główna" },
        { href: "/projects", label: "Projekty" },
        { href: "/visualizations", label: "Retusz i AI" },
      ]
    : [
        { href: "/", label: "Home" },
        { href: "/projects", label: "Projects" },
        { href: "/visualizations", label: "Retouching & AI" },
      ];

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.07] bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 sm:px-8 md:flex md:h-16 lg:px-10">
        <Link href="/" className="group min-w-0 py-2 md:py-0">
          <span className="block truncate text-sm font-bold tracking-tight text-black sm:text-base">
            Julia Koszczoł
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-slate-400 sm:block">
            Graphic Designer
          </span>
        </Link>

        <div className="col-span-2 row-start-2 flex min-w-0 items-center justify-between gap-3 pb-2 md:ml-auto md:gap-6 md:pb-0">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`whitespace-nowrap text-sm font-medium transition hover:text-[#006970] ${
                pathname === href ? "text-[#006970] font-bold" : "text-slate-700"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
        <button
          type="button"
          onClick={toggleLang}
          className="col-start-2 row-start-1 my-1.5 min-h-11 rounded-full border border-black/10 px-3 py-2 text-xs font-bold transition hover:border-[#006970] hover:text-[#006970] md:my-0"
          aria-label={lang === "pl" ? "Switch to English" : "Przełącz na polski"}
        >
          {lang.toUpperCase()}
        </button>
      </nav>
    </header>
  );
}
