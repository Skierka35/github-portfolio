"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { useLang } from "../../components/languageProvider";
import { projectImage } from "../../components/projectMedia";

const artwork = {
  burger: "/portfolio-media/donetto/donetto-burger.webp",
  menu: "/portfolio-media/donetto/donetto-menu.webp",
  logo: "/portfolio-media/donetto/donetto-logo.webp",
} as const;

const burgers = [
  { name: "Classic Bull", price: 33, pl: "Sałata, pomidor, pikle, czerwona cebula, sos autorski", en: "Lettuce, tomato, pickles, red onion, house sauce" },
  { name: "Cheese Bull", price: 36, pl: "Podwójny cheddar, pikle, cebula, sos serowy", en: "Double cheddar, pickles, onion, cheese sauce" },
  { name: "Bacon Bull", price: 39, pl: "Cheddar, chrupiący bekon, pikle, sos BBQ", en: "Cheddar, crispy bacon, pickles, BBQ sauce" },
  { name: "BBQ Bull", price: 38, pl: "Cheddar, karmelizowana cebula, sos BBQ", en: "Cheddar, caramelized onion, BBQ sauce" },
  { name: "Hot Bull", price: 38, pl: "Cheddar, jalapeño, czerwona cebula, pikantny sos", en: "Cheddar, jalapeño, red onion, hot sauce" },
] as const;

const copy = {
  pl: {
    back: "Wszystkie projekty",
    title: "Burgery ze 100% wołowiny",
    lead: "Pięć burgerów, 180 g wołowiny w każdym i prosty zestaw z frytkami, sosem i napojem.",
    menuLink: "Zobacz menu",
    caseLink: "O projekcie",
    photoAlt: "Burger Donetto z wołowiną, cheddarem i bekonem, podany z frytkami i sosem",
    photoTitle: "Zdjęcie produktowe",
    photoNote: "Burger na pierwszym planie pokazuje składniki i fakturę. Ciepłe światło podkreśla bułkę i ser, a papier z nadrukiem oraz szyld w tle wiążą ujęcie z marką Donetto.",
    openPhoto: "Otwórz duże zdjęcie",
    menuTitle: "Menu Donetto",
    menuNote: "Pięć burgerów ma wspólną bazę. W menu nazwy, składniki i ceny są w stałych kolumnach, żeby łatwo porównać warianty. Zestaw ma własny blok z dopłatą widoczną od razu.",
    menuAlt: "Pełny plakat menu Donetto z burgerami, zestawem, sosami i napojami",
    openPoster: "Otwórz pełny plakat menu",
    menuList: "Burgery",
    menuBase: "180 g · 100% wołowiny",
    bundleTitle: "Zestaw Donetto",
    bundle: "Do burgera dodaj grubo krojone frytki, sos i napój 500 ml.",
    energy: "Red Bull 250 ml w zestawie · dodatkowe 4 zł",
    identity: "Logotyp i identyfikacja",
    brief: "Lokalne bistro z krótką kartą potrzebuje dwóch rzeczy. Klient powinien szybko zrozumieć ofertę i równie szybko rozpoznać markę na szyldzie, menu czy opakowaniu.",
    logoNote: "Byk nawiązuje do wołowiny, a szeroki, jasny logotyp odcina się od czerni. Czerwień łączy znak z wyróżnieniami cen na plakacie i detalami widocznymi na zdjęciu produktowym.",
    logoAlt: "Logotyp Donetto Beef House & Bistro z głową byka, kremowym napisem i czerwonym okręgiem",
    openLogo: "Otwórz duży logotyp",
    contact: "Porozmawiajmy o współpracy",
  },
  en: {
    back: "All projects",
    title: "100% beef burgers",
    lead: "Five burgers, 180 g of beef in each, and a simple meal with fries, sauce and a drink.",
    menuLink: "View the menu",
    caseLink: "About the project",
    photoAlt: "Donetto beef burger with cheddar and bacon, served with fries and sauce",
    photoTitle: "Product photography",
    photoNote: "The close-up puts the ingredients and texture in focus. Warm light highlights the bun and cheese, while branded paper and the sign in the background tie the shot to Donetto.",
    openPhoto: "Open larger photo",
    menuTitle: "Donetto menu",
    menuNote: "All five burgers share the same beef base. Names, ingredients and prices stay in consistent columns for quick comparison. The meal deal gets a separate block with the extra cost up front.",
    menuAlt: "Full Donetto menu poster with burgers, the meal deal, sauces and drinks",
    openPoster: "Open the full menu poster",
    menuList: "Burgers",
    menuBase: "180 g · 100% beef",
    bundleTitle: "Donetto meal deal",
    bundle: "Add thick-cut fries, a sauce and a 500 ml drink to your burger.",
    energy: "Red Bull 250 ml in the meal deal · 4 zł extra",
    identity: "Logo and visual identity",
    brief: "For a neighborhood bistro with a short menu, customers should understand the offer quickly and recognize the same brand on the sign, the menu and the packaging.",
    logoNote: "The bull points to the beef offer, and the wide cream wordmark stands out against black. Red ties the mark to the price highlights on the poster and details in the product shot.",
    logoAlt: "Donetto Beef House & Bistro logo with a bull head, cream lettering and a red circle",
    openLogo: "Open larger logo",
    contact: "Let’s talk about working together",
  },
} as const;

const lightLink = "inline-flex min-h-11 items-center gap-2 font-semibold text-[#f4d6c3] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4";
const darkLink = "inline-flex min-h-11 items-center gap-2 font-semibold text-[#a21b1f] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4";

function ImageLink({ href, label, dark = false }: { href: string; label: string; dark?: boolean }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${dark ? darkLink : lightLink} text-sm`}>
      {label}<ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
    </a>
  );
}

export default function DonettoStudy() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <main className="bg-[#1a1412] px-3 py-3 text-[#fff3e5] sm:px-5 sm:py-5">
      <article className="mx-auto max-w-[1300px] overflow-hidden rounded-2xl border border-[#50362d] bg-[#211715] sm:rounded-[2rem]">
        <header>
          <div className="relative isolate bg-[#170e0c] lg:grid lg:min-h-[35rem] lg:items-center lg:overflow-hidden">
            <div className="relative aspect-[3/2] lg:absolute lg:inset-0 lg:aspect-auto">
              <Image
                src={artwork.burger}
                alt={t.photoAlt}
                fill
                priority
                sizes="(min-width: 1340px) 1300px, 100vw"
                className="object-cover object-[42%_center] lg:object-[center_56%]"
              />
              <div aria-hidden="true" className="absolute inset-0 hidden bg-linear-to-l from-[#130b09] from-12% via-[#130b09]/88 via-35% to-transparent to-72% lg:block" />
            </div>

            <div className="relative px-4 pb-7 pt-4 sm:px-8 sm:pb-10 lg:ml-auto lg:w-[49%] lg:px-11 lg:py-12 xl:px-14">
              <span className="text-sm font-bold uppercase tracking-[0.17em] text-[#ffab92]">Donetto · Beef House &amp; Bistro</span>
              <h1 className="mt-2 text-[clamp(2rem,7.2vw,4.7rem)] font-black leading-[0.98] tracking-[-0.06em] [text-wrap:balance]">
                {t.title}
              </h1>
              <p className="mt-4 max-w-[39ch] text-base leading-7 text-[#f5dfcf] sm:text-lg">{t.lead}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1">
                <a href="#menu" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#a91d23] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#c02b30] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffab92]">
                  {t.menuLink}<ArrowDown aria-hidden="true" size={16} />
                </a>
                <a href="#identyfikacja" className={`${lightLink} text-sm`}>{t.caseLink}</a>
              </div>
            </div>
          </div>
          <div className="grid gap-x-7 gap-y-1 border-t border-[#57342b] px-4 py-5 sm:px-8 md:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] md:items-start lg:px-12">
            <div>
              <h2 className="text-lg font-bold">{t.photoTitle}</h2>
              <ImageLink href={artwork.burger} label={t.openPhoto} />
            </div>
            <p className="max-w-[61ch] text-sm leading-6 text-[#eedacc] sm:text-base sm:leading-7">{t.photoNote}</p>
          </div>
        </header>

        <section id="menu" aria-labelledby="donetto-menu" className="scroll-mt-24 bg-[#fff4e6] px-4 py-8 text-[#251715] sm:px-8 sm:py-12 lg:px-12">
          <h2 id="donetto-menu" className="text-[clamp(2rem,6vw,4rem)] font-black leading-none tracking-[-0.055em]">{t.menuTitle}</h2>
          <p className="mt-3 max-w-[62ch] text-base leading-7 text-[#4c3832] sm:text-lg">{t.menuNote}</p>

          <div className="mt-6 grid items-start gap-6 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b-2 border-[#a91d23] pb-2.5">
                <h3 className="text-lg font-black uppercase tracking-wide">{t.menuList}</h3>
                <p className="text-sm font-bold text-[#9c161e]">{t.menuBase}</p>
              </div>
              <ul>
                {burgers.map((burger) => (
                  <li key={burger.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 border-b border-[#e1cfc2] py-3">
                    <div className="min-w-0">
                      <h4 className="text-lg font-black tracking-tight">{burger.name}</h4>
                      <p className="mt-0.5 text-sm leading-6 text-[#503b33]">{burger[lang]}</p>
                    </div>
                    <p className="whitespace-nowrap text-lg font-black tabular-nums text-[#9c161e]">{burger.price} zł</p>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl bg-[#8f1620] p-4 text-white">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                  <h3 className="text-lg font-black">{t.bundleTitle}</h3>
                  <span className="whitespace-nowrap text-xl font-black tabular-nums">+14 zł</span>
                </div>
                <p className="mt-1 text-sm leading-6">{t.bundle}</p>
                <p className="mt-1 text-xs leading-5 text-[#ffe4d7]">{t.energy}</p>
              </div>
            </div>

            <figure className="min-w-0 md:justify-self-center">
              <Image
                src={projectImage(artwork.menu, "preview")}
                alt={t.menuAlt}
                width={853}
                height={1280}
                sizes="(min-width: 768px) 44vw, 100vw"
                className="h-auto w-full max-w-[32rem] rounded-xl"
              />
              <figcaption className="mt-1">
                <ImageLink href={artwork.menu} label={t.openPoster} dark />
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="identyfikacja" aria-labelledby="donetto-identity" className="grid scroll-mt-24 items-center gap-5 px-4 py-8 sm:px-8 sm:py-12 md:grid-cols-2 lg:gap-10 lg:px-12">
          <div className="min-w-0">
            <h2 id="donetto-identity" className="text-[clamp(1.9rem,5vw,3.55rem)] font-black leading-[1.05] tracking-[-0.05em]">{t.identity}</h2>
            <p className="mt-4 max-w-[52ch] text-base leading-7 text-[#f5dfcf]">{t.brief}</p>
            <p className="mt-3 max-w-[52ch] text-base leading-7 text-[#f5dfcf]">{t.logoNote}</p>
          </div>
          <figure className="min-w-0">
            <Image
              src={projectImage(artwork.logo, "preview")}
              alt={t.logoAlt}
              width={1280}
              height={853}
              sizes="(min-width: 768px) 48vw, 100vw"
              className="h-auto w-full rounded-xl border border-[#54372d]"
            />
            <figcaption className="mt-1">
              <ImageLink href={artwork.logo} label={t.openLogo} />
            </figcaption>
          </figure>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-[#57342b] px-4 py-3 sm:px-8 sm:py-5 lg:px-12">
          <Link href="/projects" className={`${lightLink} text-sm`}><ArrowLeft aria-hidden="true" size={16} />{t.back}</Link>
          <Link href="/#kontakt" className={`${lightLink} text-sm`}>{t.contact}<ArrowUpRight aria-hidden="true" size={16} /></Link>
        </footer>
      </article>
    </main>
  );
}
