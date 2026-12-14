"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "../../components/languageProvider";
import { projectImage } from "../../components/projectMedia";

const comparison = "/portfolio-media/struvoria-comparison.webp";
const images = {
  brochure: { source: "/StruvoriaBroszurka.png", width: 905, height: 1280 },
  instagram: { source: "/FluxStruvoria.png", width: 940, height: 788 },
} as const;

const copy = {
  pl: {
    back: "Wszystkie projekty",
    intro: "Dwa formaty dla fikcyjnej marki z branży budowlanej. Broszura pomaga znaleźć właściwy produkt w ofercie FLUX, a reklama na Instagramie przedstawia membranę i jej trzy główne cechy w jednym kadrze.",
    context: "Projekt powstał na bazie zadania rekrutacyjnego. Na potrzeby portfolio opracowałam fikcyjną markę i wizualizacje produktów. Parametry w broszurze są poglądowe.",
    contents: "Materiały w projekcie",
    fullImage: "Otwórz duży obraz",
    contact: "Porozmawiajmy o współpracy",
    brochure: {
      title: "Broszura produktowa",
      note: "Na górze umieściłam zdjęcie dachu i nagłówek o dachach skośnych, żeby od razu pokazać zastosowanie produktów. Niżej powtarzalny układ kart prowadzi od wizualizacji produktu do jego parametrów.",
      alt: "Pełna broszura FLUX ze zdjęciem domu, trzema kartami produktów i podsumowaniem u dołu",
    },
    comparison: {
      title: "Zbliżenie porównania produktów",
      note: "Dwie membrany i taśmę zestawiłam w sąsiednich kartach. W kartach membran gramatura i wartość Sd są w tych samych miejscach, więc różnice można wychwycić bez szukania ich w tekście. Karta taśmy zachowuje układ, ale pokazuje parametry właściwe dla akcesorium.",
      alt: "Fragment broszury pokazujący obok siebie karty FLUX Universal, FLUX Full Shield i taśmy FLUX Pro",
      products: [
        { name: "FLUX Universal", details: "Membrana uniwersalna · 115 g/m² · Sd ok. 0,03 m" },
        { name: "FLUX Full Shield", details: "Membrana dachowa · 180 g/m² · Sd ok. 0,02 m" },
        { name: "FLUX Pro", details: "Jednostronna taśma klejąca · rolka 60 mm × 25 m" },
      ],
    },
    instagram: {
      title: "Reklama na Instagramie",
      note: "Duży napis FLUX i zdjęcie rolki przyciągają wzrok jako pierwsze. Niżej czerwone pole oddziela trzy korzyści od zdjęcia, a ikony pomagają szybko rozróżnić paroprzepuszczalność, wodoszczelność i odporność mechaniczną.",
      alt: "Reklama FLUX z rolką membrany na tle dachu i trzema ikonami na czerwonym polu",
    },
  },
  en: {
    back: "All projects",
    intro: "Two formats for a fictional construction brand. The brochure helps readers find a suitable FLUX product, while the Instagram ad introduces the roofing membrane and its three main features in a single frame.",
    context: "The project began as a recruitment assignment. I developed a fictional brand and product visuals for the portfolio version. The brochure specifications are illustrative.",
    contents: "Project materials",
    fullImage: "Open larger image",
    contact: "Let’s talk about working together",
    brochure: {
      title: "Product brochure",
      note: "I put a roof photo and a headline about pitched roofs at the top to show where the products are used. Lower down, the consistent card layout takes readers from each product visual to its specifications.",
      alt: "Full FLUX brochure with a house photo, three product cards and a summary at the bottom",
    },
    comparison: {
      title: "Close-up of the product comparison",
      note: "I placed the two membranes and the tape in adjacent cards. Both membrane cards put weight and Sd value in the same positions, so readers can spot the differences without searching the copy. The tape keeps the same layout with its own relevant specifications.",
      alt: "Brochure close-up showing the FLUX Universal, FLUX Full Shield and FLUX Pro tape cards side by side",
      products: [
        { name: "FLUX Universal", details: "Universal membrane · 115 g/m² · Sd approx. 0.03 m" },
        { name: "FLUX Full Shield", details: "Roofing membrane · 180 g/m² · Sd approx. 0.02 m" },
        { name: "FLUX Pro", details: "Single-sided adhesive tape · 60 mm × 25 m roll" },
      ],
    },
    instagram: {
      title: "Instagram ad",
      note: "The large FLUX wordmark and the roll catch the eye first. A red panel separates the three benefits from the photo, and icons help readers distinguish vapor permeability, water resistance and mechanical strength.",
      alt: "FLUX Instagram ad with a membrane roll in front of a roof and three icons on a red panel",
    },
  },
} as const;

const headingClass = "text-[clamp(1.7rem,5vw,3rem)] font-black leading-[1.05] tracking-[-0.045em] text-[#231b19]";
const noteClass = "mt-3 max-w-[56ch] text-base leading-7 text-slate-700 sm:text-lg sm:leading-8";
const linkClass = "inline-flex min-h-11 items-center gap-2 font-semibold text-[#9c1825] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4";

function Artwork({
  source, large, width, height, alt, label, sizes,
}: {
  source: string;
  large: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  sizes: string;
}) {
  return (
    <figure className="min-w-0">
      <Image src={source} alt={alt} width={width} height={height} sizes={sizes} className="h-auto w-full rounded-xl sm:rounded-2xl" />
      <figcaption className="mt-1">
        <a
          href={large}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} — ${alt}`}
          className={`${linkClass} text-sm`}
        >
          {label}
          <ArrowUpRight aria-hidden="true" size={16} />
        </a>
      </figcaption>
    </figure>
  );
}

export default function StruvoriaStudy() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <main className="bg-[#f4f1ed] px-3 py-3 text-slate-900 sm:px-5 sm:py-5">
      <article className="mx-auto max-w-[1140px] rounded-2xl border border-[#ded6cc] bg-[#fdfcf9] px-4 sm:rounded-[2rem] sm:px-8 lg:px-14">
        <header className="border-b border-[#e1d9d0] pb-8 pt-5 sm:pb-10 sm:pt-8">
          <Link href="/projects" className={`${linkClass} text-sm`}>
            <ArrowLeft aria-hidden="true" size={16} />
            {t.back}
          </Link>
          <h1 className="mt-4 text-[clamp(2.6rem,9vw,6rem)] font-black leading-none tracking-[-0.065em] text-[#231b19]">
            Struvoria <span className="text-[#b21826]">| FLUX</span>
          </h1>
          <p className="mt-5 max-w-[65ch] text-base leading-7 text-slate-700 sm:text-xl sm:leading-8">{t.intro}</p>
          <p className="mt-3 max-w-[75ch] text-sm leading-6 text-slate-600">{t.context}</p>
          <nav aria-label={t.contents} className="mt-5 flex flex-wrap gap-2.5">
            <a href="#broszura" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d9c9bd] px-3.5 text-sm font-semibold text-[#87202b] hover:bg-[#f2e7df]">
              {t.brochure.title}<ArrowDown aria-hidden="true" size={14} className="shrink-0" />
            </a>
            <a href="#porownanie" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d9c9bd] px-3.5 text-sm font-semibold text-[#87202b] hover:bg-[#f2e7df]">
              {t.comparison.title}<ArrowDown aria-hidden="true" size={14} className="shrink-0" />
            </a>
            <a href="#reklama" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d9c9bd] px-3.5 text-sm font-semibold text-[#87202b] hover:bg-[#f2e7df]">
              {t.instagram.title}<ArrowDown aria-hidden="true" size={14} className="shrink-0" />
            </a>
          </nav>
        </header>

        <section id="broszura" aria-labelledby="brochure-title" className="grid scroll-mt-24 items-start gap-5 border-b border-[#e1d9d0] py-8 md:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] md:gap-10 md:py-12">
          <div>
            <h2 id="brochure-title" className={headingClass}>{t.brochure.title}</h2>
            <p className={noteClass}>{t.brochure.note}</p>
          </div>
          <Artwork
            source={projectImage(images.brochure.source, "preview")}
            large={projectImage(images.brochure.source, "detail")}
            width={images.brochure.width}
            height={images.brochure.height}
            alt={t.brochure.alt}
            label={t.fullImage}
            sizes="(min-width: 768px) 60vw, 100vw"
          />
        </section>

        <section id="porownanie" aria-labelledby="comparison-title" className="scroll-mt-24 border-b border-[#e1d9d0] py-8 md:py-12">
          <h2 id="comparison-title" className={headingClass}>{t.comparison.title}</h2>
          <p className={noteClass}>{t.comparison.note}</p>
          <div className="mt-5 md:mt-7">
            <Artwork source={comparison} large={comparison} width={1600} height={1163} alt={t.comparison.alt} label={t.fullImage} sizes="(min-width: 1140px) 1028px, 100vw" />
          </div>
          <dl className="mt-3 grid gap-2 sm:grid-cols-3">
            {t.comparison.products.map(({ name, details }) => (
              <div key={name} className="rounded-xl border border-[#e1d9d0] bg-[#f5efe9] p-3.5">
                <dt className="font-bold text-[#231b19]">{name}</dt>
                <dd className="mt-1 text-sm leading-6 text-slate-700">{details}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="reklama" aria-labelledby="instagram-title" className="grid scroll-mt-24 items-start gap-5 py-8 md:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] md:gap-10 md:py-12">
          <div>
            <h2 id="instagram-title" className={headingClass}>{t.instagram.title}</h2>
            <p className={noteClass}>{t.instagram.note}</p>
          </div>
          <Artwork
            source={projectImage(images.instagram.source, "preview")}
            large={projectImage(images.instagram.source, "detail")}
            width={images.instagram.width}
            height={images.instagram.height}
            alt={t.instagram.alt}
            label={t.fullImage}
            sizes="(min-width: 768px) 60vw, 100vw"
          />
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-x-7 gap-y-1 border-t border-[#e1d9d0] py-4 sm:py-6">
          <Link href="/projects" className={`${linkClass} text-sm`}><ArrowLeft aria-hidden="true" size={16} />{t.back}</Link>
          <Link href="/#kontakt" className={`${linkClass} text-sm`}>{t.contact}<ArrowUpRight aria-hidden="true" size={16} /></Link>
        </footer>
      </article>
    </main>
  );
}
