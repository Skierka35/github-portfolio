"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Linkedin, Mail } from "lucide-react";
import HomeLatestProjects from "./components/homeLatestProjects";
import { useLang } from "./components/languageProvider";

const TEXT = {
  pl: {
    name: "Julia Koszczoł",
    role: "Graphic Designer",
    navProjects: "Projekty",
    navAbout: "O mnie",
    navContact: "Kontakt",
    allProjects: "Wszystkie projekty",
    kicker: "Grafika reklamowa · branding · social media",
    heroLineOne: "Kreatywne rozwiązania,",
    heroLineTwo: "które mają cel.",
    heroLead:
      "Projektuję materiały wizualne dla marek, łącząc reklamowe podejście z ilustracyjnym wyczuciem koloru i kompozycji.",
    viewProjects: "Zobacz projekty",
    contact: "Kontakt",
    selectedLabel: "Portfolio",
    selectedTitle: "Wybrane realizacje",
    selectedDescription:
      "Kilka projektów, które najlepiej pokazują mój sposób myślenia o marce, reklamie i komunikacji wizualnej.",
    aboutLabel: "O mnie",
    aboutTitle: "Projektuję po to, żeby komunikat był zauważony i zrozumiany.",
    aboutText:
      "Z wykształcenia jestem grafikiem komputerowym. Mam doświadczenie w grafice reklamowej i prowadzeniu firmowych social mediów, a obecnie rozwijam również własną działalność jako ilustratorka 2D. Lubię projekty, w których estetyka pracuje razem z funkjonalnością.",
    toolsLabel: "Narzędzia",
    tools: [
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Canva",
      "Figma",
      "CapCut",
      "Blender",
      "AI",
    ],
    areasLabel: "Obszary",
    areas: ["Branding", "Grafika reklamowa", "Social media", "DTP", "Ilustracja"],
    contactLabel: "Kontakt",
    contactTitle: "Porozmawiajmy.",
    contactText:
      "Szukasz grafika do zespołu albo chcesz porozmawiać o współpracy? Najszybciej znajdziesz mnie mailowo lub na LinkedIn.",
    emailButton: "Napisz e-mail",
    linkedinButton: "LinkedIn",
    footer: "Portfolio Julia Koszczoł",
    email: "Julia.Koszczol112@gmail.com",
    linkedin: "https://www.linkedin.com/in/julia-koszczo%C5%82-199516226/",
  },
  en: {
    name: "Julia Koszczoł",
    role: "Graphic Designer",
    navProjects: "Projects",
    navAbout: "About",
    navContact: "Contact",
    allProjects: "All projects",
    kicker: "Advertising design · branding · social media",
    heroLineOne: "Creative solutions,",
    heroLineTwo: "made with purpose.",
    heroLead:
      "I design visual materials for brands, combining advertising thinking with an illustrative sense of color and composition.",
    viewProjects: "View projects",
    contact: "Contact",
    selectedLabel: "Portfolio",
    selectedTitle: "Selected work",
    selectedDescription:
      "A selection of projects that best show how I approach brands, advertising and visual communication.",
    aboutLabel: "About",
    aboutTitle: "I design so the message gets noticed and understood.",
    aboutText:
      "I am a trained graphic designer with experience in advertising design and managing company social media. I also develop my own work as a 2D illustrator. I enjoy projects where aesthetics support function rather than compete with it.",
    toolsLabel: "Tools",
    tools: [
      "Photoshop",
      "Illustrator",
      "InDesign",
      "Canva",
      "Figma",
      "CapCut",
      "Blender",
      "AI",
    ],
    areasLabel: "Focus",
    areas: ["Branding", "Advertising", "Social media", "DTP", "Illustration"],
    contactLabel: "Contact",
    contactTitle: "Let’s talk.",
    contactText:
      "Looking for a graphic designer to join your team or want to discuss a project? Email and LinkedIn are the quickest ways to reach me.",
    emailButton: "Email me",
    linkedinButton: "LinkedIn",
    footer: "Portfolio Julia Koszczoł",
    email: "Julia.Koszczol112@gmail.com",
    linkedin: "https://www.linkedin.com/in/julia-koszczo%C5%82-199516226/",
  },
} as const;

const labelClass =
  "font-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[#006970]";

export default function Home() {
  const { lang, toggleLang } = useLang();
  const t = TEXT[lang];

  return (
    <main className="min-h-screen bg-[#f4f4f1] px-3 py-3 text-slate-900 sm:px-5 sm:py-5">
      <div className="mx-auto max-w-[1320px] overflow-hidden rounded-[1.5rem] border border-black/[0.06] bg-white shadow-sm sm:rounded-[2rem]">
        <header className="sticky top-0 z-50 border-b border-black/[0.07] bg-white/90 backdrop-blur-xl">
          <div className="flex h-16 items-center justify-between px-5 sm:px-8 lg:px-10">
            <a href="#top" className="group min-w-0">
              <span className="block truncate text-sm font-bold tracking-tight text-black sm:text-base">
                {t.name}
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-slate-400 sm:block">
                {t.role}
              </span>
            </a>

            <nav className="flex items-center gap-4 sm:gap-6">
              <a
                href="#projekty"
                className="text-sm font-medium text-slate-700 transition hover:text-[#006970]"
              >
                {t.navProjects}
              </a>
              <a
                href="#o-mnie"
                className="hidden text-sm font-medium text-slate-700 transition hover:text-[#006970] sm:block"
              >
                {t.navAbout}
              </a>
              <a
                href="#kontakt"
                className="hidden text-sm font-medium text-slate-700 transition hover:text-[#006970] md:block"
              >
                {t.navContact}
              </a>
              <Link
                href="/projects"
                className="hidden text-sm font-medium text-slate-700 transition hover:text-[#006970] lg:block"
              >
                {t.allProjects}
              </Link>
              <button
                type="button"
                onClick={toggleLang}
                className="rounded-full border border-black/10 px-3 py-2 text-xs font-bold transition hover:border-[#006970] hover:text-[#006970]"
                aria-label="Toggle language"
              >
                {lang.toUpperCase()}
              </button>
            </nav>
          </div>
        </header>

        <div id="top" className="px-5 sm:px-8 lg:px-10">
          <section className="grid min-h-[500px] gap-10 py-14 sm:min-h-[560px] sm:py-16 lg:grid-cols-[minmax(0,780px)_280px] lg:items-start lg:gap-14 lg:py-20 xl:grid-cols-[minmax(0,820px)_320px] xl:gap-16">
            <div>
              <p className={labelClass}>{t.kicker}</p>

              <h1 className="mt-5 max-w-[820px] text-[clamp(2.6rem,7vw,6.5rem)] font-black leading-[0.9] tracking-[-0.065em] text-black">
                {t.heroLineOne}
                <br />
                <span className="italic text-[#006970]">{t.heroLineTwo}</span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                {t.heroLead}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#projekty"
                  className="inline-flex items-center gap-3 bg-black px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-[#006970]"
                >
                  {t.viewProjects}
                  <ArrowDown size={15} />
                </a>

                <a
                  href={`mailto:${t.email}`}
                  className="inline-flex items-center gap-3 border border-black/15 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-900 transition hover:border-[#006970] hover:text-[#006970]"
                >
                  {t.contact}
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <aside className="hidden lg:block lg:pt-16 xl:pt-14">
              <div className="relative aspect-[4/5] w-52 overflow-hidden rounded-2xl bg-slate-100 xl:w-56">
                <Image
                  src="/prof.png"
                  alt={t.name}
                  fill
                  sizes="224px"
                  className="object-cover"
                  priority
                />
              </div>

              <div className="mt-5">
                <p className="text-xl font-bold tracking-tight text-black">
                  {t.name}
                </p>
                <p className="mt-1 text-sm text-slate-500">{t.role}</p>
              </div>

              <div className="mt-5 space-y-3 text-sm text-slate-600">
                <a
                  href={`mailto:${t.email}`}
                  className="flex items-center gap-3 transition hover:text-[#006970]"
                >
                  <Mail size={16} />
                  <span className="break-all">{t.email}</span>
                </a>

                <a
                  href={t.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 transition hover:text-[#006970]"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </aside>
          </section>

          <section
            id="projekty"
            className="scroll-mt-20 border-t border-black/10 py-14 sm:py-16 lg:py-20"
          >
            <div className="mb-9 grid gap-4 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <p className={labelClass}>{t.selectedLabel}</p>
                <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] text-black sm:text-5xl">
                  {t.selectedTitle}
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-slate-600 sm:text-base lg:justify-self-end">
                {t.selectedDescription}
              </p>
            </div>

            <HomeLatestProjects />
          </section>

          <section
            id="o-mnie"
            className="scroll-mt-20 border-t border-black/10 py-14 sm:py-16 lg:py-20"
          >
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
              <div>
                <p className={labelClass}>{t.aboutLabel}</p>
                <h2 className="mt-4 max-w-xl text-3xl font-black leading-tight tracking-[-0.04em] text-black sm:text-5xl">
                  {t.aboutTitle}
                </h2>
              </div>

              <div>
                <p className="max-w-2xl text-base leading-8 text-slate-700 sm:text-lg sm:leading-9">
                  {t.aboutText}
                </p>

                <div className="mt-9 grid gap-7 sm:grid-cols-2">
                  <div>
                    <p className={labelClass}>{t.toolsLabel}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {t.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border border-black/10 px-3 py-1.5 text-xs text-slate-700"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className={labelClass}>{t.areasLabel}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {t.areas.map((area) => (
                        <span
                          key={area}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-700"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            id="kontakt"
            className="scroll-mt-20 border-t border-black/10 py-14 sm:py-16 lg:py-20"
          >
            <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <p className={labelClass}>{t.contactLabel}</p>
                <h2 className="mt-4 text-5xl font-black tracking-[-0.05em] text-black sm:text-7xl">
                  {t.contactTitle}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                  {t.contactText}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:justify-end">
                <a
                  href={`mailto:${t.email}`}
                  className="inline-flex items-center gap-3 bg-[#006970] px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-white transition hover:brightness-110"
                >
                  <Mail size={16} />
                  {t.emailButton}
                </a>
                <a
                  href={t.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 border border-black/15 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-900 transition hover:border-[#006970] hover:text-[#006970]"
                >
                  <Linkedin size={16} />
                  {t.linkedinButton}
                </a>
              </div>
            </div>
          </section>
        </div>

        <footer className="flex flex-col gap-2 border-t border-black/[0.07] px-5 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <span>{t.footer}</span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </div>
    </main>
  );
}
