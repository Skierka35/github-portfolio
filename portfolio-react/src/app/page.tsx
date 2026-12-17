"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Linkedin, Mail } from "lucide-react";
import HomeLatestProjects from "./components/homeLatestProjects";
import { useLang } from "./components/languageProvider";
import { projectImage } from "./components/projectMedia";
import "./home.css";

const TEXT = {
  pl: {
    name: "Julia Koszczoł",
    role: "Graphic Designer",
    navProjects: "Projekty",
    navVisualizations: "Retusz i AI",
    navAbout: "O mnie",
    navContact: "Kontakt",
    heroLeadIn: "Projektuję opakowania",
    heroAccent: "i grafikę reklamową.",
    heroLead:
      "Łączę ilustrację, typografię i skład. Tworzę etykiety, broszury produktowe oraz materiały do social mediów.",
    viewStruvoria: "Zobacz projekt Struvoria",
    contact: "Skontaktuj się ze mną",
    heroCaption: "Broszura produktowa i reklama na Instagram",
    heroAdAlt: "Czerwono-czarna reklama membrany dachowej FLUX",
    heroBrochureAlt: "Broszura Struvoria z porównaniem dwóch membran i taśmy",
    selectedTitle: "Wybrane realizacje",
    aboutLabel: "O mnie",
    aboutTitle: "Cześć, jestem Julia.",
    aboutText:
      "Z wykształcenia jestem graficzką komputerową. Pracowałam przy grafice reklamowej i prowadziłam firmowe social media, a dziś rozwijam też własną działalność jako ilustratorka 2D.",
    approach: "Lubię zaczynać od pytania, co odbiorca ma zauważyć jako pierwsze. Potem dobieram kolor, ilustrację i układ tak, żeby tę informację dało się szybko znaleźć i zrozumieć.",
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
    areas: ["Branding", "Grafika reklamowa", "Social media", "DTP", "Ilustracja", "Retusz i wizualizacje AI"],
    contactLabel: "Kontakt",
    contactTitle: "Porozmawiajmy.",
    contactText:
      "Szukasz graficzki do zespołu albo potrzebujesz projektu opakowania, materiałów reklamowych lub ilustracji? Napisz do mnie lub odezwij się na LinkedIn.",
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
    navVisualizations: "Retouching & AI",
    navAbout: "About",
    navContact: "Contact",
    heroLeadIn: "I design packaging",
    heroAccent: "and advertising.",
    heroLead:
      "I bring illustration, typography and layout together in labels, product brochures and social media graphics.",
    viewStruvoria: "Explore the Struvoria project",
    contact: "Get in touch",
    heroCaption: "Product brochure and Instagram ad",
    heroAdAlt: "Red and black ad for FLUX roofing membrane",
    heroBrochureAlt: "Struvoria brochure comparing two roofing membranes and tape",
    selectedTitle: "Selected work",
    aboutLabel: "About",
    aboutTitle: "Hi, I’m Julia.",
    aboutText:
      "I’m a trained graphic designer. I’ve worked on advertising graphics and managed company social media, and I’m also building my own practice as a 2D illustrator.",
    approach: "I like to start by asking what the audience should notice first. Then I use color, illustration and layout to make that information easy to find and understand.",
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
    areas: ["Branding", "Advertising", "Social media", "DTP", "Illustration", "Retouching & AI visualization"],
    contactLabel: "Contact",
    contactTitle: "Let’s talk.",
    contactText:
      "Looking for a designer to join your team or need help with packaging, advertising or illustration? Get in touch by email or on LinkedIn.",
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
      <div className="mx-auto max-w-[1320px] rounded-[1.5rem] border border-black/[0.06] bg-[#fdfcf9] shadow-sm sm:rounded-[2rem]">
        <header className="sticky top-0 z-50 rounded-t-[1.5rem] border-b sm:rounded-t-[2rem] border-black/[0.07] bg-white/90 backdrop-blur-xl">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 sm:px-8 md:flex md:h-16 lg:px-10">
            <a href="#top" className="group min-w-0 py-2 md:py-0">
              <span className="block truncate text-sm font-bold tracking-tight text-black sm:text-base">
                {t.name}
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-slate-400 sm:block">
                {t.role}
              </span>
            </a>

            <nav className="col-span-2 row-start-2 flex min-w-0 items-center justify-between gap-2 pb-2 text-sm sm:gap-5 md:ml-auto md:flex-nowrap md:gap-5 md:pb-0">
              <a
                href="#o-mnie"
                className="whitespace-nowrap text-sm font-medium text-slate-700 transition hover:text-[#006970]"
              >
                {t.navAbout}
              </a>
              <a
                href="#kontakt"
                className="text-sm font-medium text-slate-700 transition hover:text-[#006970]"
              >
                {t.navContact}
              </a>
              <Link
                href="/projects"
                className="whitespace-nowrap text-sm font-medium text-slate-700 transition hover:text-[#006970]"
              >
                {t.navProjects}
              </Link>
              <Link
                href="/visualizations"
                className="whitespace-nowrap text-sm font-medium text-slate-700 transition hover:text-[#006970]"
              >
                {t.navVisualizations}
              </Link>
            </nav>
            <button
                type="button"
                onClick={toggleLang}
                className="col-start-2 row-start-1 my-1.5 min-h-11 rounded-full border border-black/10 px-3 py-2 text-xs font-bold transition hover:border-[#006970] hover:text-[#006970] md:my-0"
                aria-label={lang === "pl" ? "Switch to English" : "Przełącz na polski"}
              >
                {lang.toUpperCase()}
            </button>
          </div>
        </header>

        <div id="top" className="px-5 sm:px-8 lg:px-10">
          <section aria-labelledby="home-title" className="grid gap-5 pb-12 pt-7 sm:gap-8 sm:py-12 md:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] md:items-center lg:gap-12 lg:py-16">
            <div className="min-w-0">
              <h1 id="home-title" className="max-w-[16ch] text-[clamp(2.1rem,6.8vw,4rem)] font-black leading-[0.98] tracking-[-0.06em] text-black md:text-[clamp(2.1rem,4.9vw,5.25rem)] lg:max-w-[13ch] lg:text-[clamp(2.8rem,5.2vw,5.25rem)]">
                {t.heroLeadIn}{" "}
                <span className="text-[#006970]">{t.heroAccent}</span>
              </h1>
              <p className="mt-4 max-w-[43ch] text-sm leading-6 text-slate-700 sm:mt-6 sm:text-base sm:leading-7">
                {t.heroLead}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 sm:mt-7">
                <Link
                  href="/projects/struvoria"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1f2221] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#006970] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006970] sm:px-5"
                >
                  <span className="text-sm">{t.viewStruvoria}</span>
                  <ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
                </Link>
                <a href="#kontakt" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#006970] underline-offset-4 hover:underline">
                  {t.contact}
                </a>
              </div>
            </div>

            <figure className="min-w-0">
              <div className="home-hero-art relative isolate aspect-[7/5] overflow-hidden rounded-2xl sm:rounded-[2rem]">
                <div className="home-hero-ad absolute left-[7%] top-[15%] z-10 h-[72%] w-[49%] -rotate-[8deg]">
                  <Image
                    src={projectImage("/FluxStruvoria.png", "cover")}
                    alt={t.heroAdAlt}
                    fill
                    priority
                    sizes="(min-width: 768px) 25vw, 46vw"
                    className="rounded-sm object-contain"
                  />
                </div>
                <div className="home-hero-brochure absolute right-[10%] top-[7%] z-20 h-[86%] w-[42%] rotate-[7deg]">
                  <Image
                    src={projectImage("/StruvoriaBroszurka.png", "preview")}
                    alt={t.heroBrochureAlt}
                    fill
                    sizes="(min-width: 768px) 22vw, 39vw"
                    className="rounded-sm object-contain"
                  />
                </div>
              </div>
              <figcaption className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-0.5 text-sm">
                <strong className="text-black">Struvoria | FLUX</strong>
                <span className="text-slate-600">{t.heroCaption}</span>
              </figcaption>
            </figure>
          </section>

          <section
            id="o-mnie"
            aria-labelledby="about-title"
            className="scroll-mt-24 border-t border-black/10 py-12 sm:py-16 lg:py-20"
          >
            <div className="grid items-start gap-x-8 gap-y-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-x-16">
              <div className="md:col-start-2">
                <p className={labelClass}>{t.aboutLabel}</p>
                <h2 id="about-title" className="mt-3 text-4xl font-black leading-tight tracking-[-0.045em] text-black sm:text-5xl">
                  {t.aboutTitle}
                </h2>
              </div>

              <figure className="w-full max-w-[19rem] md:col-start-1 md:row-span-2 md:row-start-1 md:max-w-[23rem]">
                <Image
                  src="/portfolio-media/portrait.webp"
                  alt={t.name}
                  width={480}
                  height={600}
                  sizes="(min-width: 768px) 368px, (min-width: 400px) 304px, 85vw"
                  className="h-auto w-full rounded-2xl sm:rounded-[2rem]"
                />
                <figcaption className="mt-3">
                  <p className="font-bold text-black">{t.name}</p>
                  <p className="text-sm text-slate-600">{t.role}</p>
                </figcaption>
              </figure>

              <div className="min-w-0 md:col-start-2">
                <p className="max-w-[57ch] text-base leading-7 text-slate-800 sm:text-lg sm:leading-8">
                  {t.aboutText}
                </p>
                <p className="mt-4 max-w-[57ch] text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
                  {t.approach}
                </p>
                <a href="#kontakt" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#006970] underline-offset-4 hover:underline">
                  {t.contact}
                  <ArrowDownRight aria-hidden="true" size={16} />
                </a>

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
            id="projekty"
            aria-labelledby="work-title"
            className="scroll-mt-24 border-t border-black/10 py-12 sm:py-16 lg:py-20"
          >
            <h2 id="work-title" className="mb-7 text-4xl font-black tracking-[-0.04em] text-black sm:mb-10 sm:text-5xl">
              {t.selectedTitle}
            </h2>
            <HomeLatestProjects />
          </section>

          <section
            id="kontakt"
            className="scroll-mt-20 border-t border-black/10 py-14 sm:py-16 lg:py-20"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
              <div>
                <p className={labelClass}>{t.contactLabel}</p>
                <h2 className="mt-4 break-words text-[clamp(2rem,7vw,3rem)] font-black tracking-[-0.05em] text-black sm:text-7xl">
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
