"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { useLang, type Lang } from "../components/languageProvider";
import ProjectPreviewModal from "../components/ProjectPreviewModal";
import { getProjectContent, projectImage } from "../components/projectMedia";
import type { Project } from "../components/projects";
import { VISUALIZATION_SECTIONS } from "./data";
import "./carousel.css";

const text = {
  pl: {
    title: "Retusz i wizualizacje 3D",
    accent: "z AI.",
    intro: "Wizualizacje produktowe do e-commerce i reklamy. Pokazuję produkty w aranżacjach, pracę ze światłem i kompozycją oraz różne ujęcia tego samego wzoru lub przedmiotu.",
    source: "Zdjęcia referencyjne oznaczyłam w odpowiedniej galerii.",
    jump: "Zobacz realizacje",
    open: "Otwórz galerię",
    photoCount: "zdjęcia",
    video: "wideo",
    imageNav: "Przejdź do tematu",
    contact: "Porozmawiajmy o współpracy",
    projects: "Pozostałe projekty",
    carousel: "Wybrane wizualizacje",
    previous: "Poprzednie zdjęcie",
    next: "Następne zdjęcie",
    pause: "Wstrzymaj animację",
    resume: "Wznów animację",
  },
  en: {
    title: "Retouching and 3D visuals",
    accent: "with AI.",
    intro: "Product imagery for e-commerce and advertising. I explore products in styled settings, lighting, composition and different views of the same pattern or object.",
    source: "Reference photographs are labeled in their gallery.",
    jump: "Explore the work",
    open: "Open gallery",
    photoCount: "images",
    video: "video",
    imageNav: "Jump to a category",
    contact: "Let’s talk about working together",
    projects: "Other projects",
    carousel: "Selected visuals",
    previous: "Previous image",
    next: "Next image",
    pause: "Pause animation",
    resume: "Resume animation",
  },
} as const;

const projects = VISUALIZATION_SECTIONS.flatMap((section) => section.projects);
const slides = ["swiecznik", "botaniczna", "glimmerstone-basic", "fotel", "moller-christmas", "dzbanek", "lampa", "stolik"].flatMap((slug) => {
  const project = projects.find((item) => item.slug === slug);
  return project ? [project] : [];
});
const slideDuration = 5500;
const carouselButton = "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[#d3d9d4] bg-white text-[#1f3331] transition-colors hover:border-[#006970] hover:text-[#006970] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006970]";

function VisualizationCarousel({ lang }: { lang: Lang }) {
  const t = text[lang];
  const [activeIndex, setActiveIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);
  const active = slides[activeIndex];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing || hovering) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setActiveIndex((index) => (index + 1) % slides.length);
      }
    }, slideDuration);
    return () => window.clearInterval(timer);
  }, [playing, hovering]);

  function step(direction: number) {
    setPlaying(false);
    setActiveIndex((index) => (index + direction + slides.length) % slides.length);
  }

  return (
    <section
      aria-label={t.carousel}
      className="mx-auto w-full max-w-[540px] min-w-0"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-[#ece7e0] sm:rounded-2xl">
        {slides.map((slide, index) => {
          const image = slide.images[0];
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.slug}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${isActive ? "opacity-100" : "pointer-events-none opacity-0"}`}
            >
              <Image
                src={projectImage(image, "cover")}
                alt={isActive ? slide.imageLabels?.[image]?.[lang] ?? getProjectContent(slide, lang).title : ""}
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 540px, (min-width: 768px) 50vw, 100vw"
                data-active={isActive}
                className="visualization-carousel-image object-contain"
                style={{
                  animationDuration: `${slideDuration}ms`,
                  animationPlayState: playing && !hovering ? "running" : "paused",
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p aria-live={playing ? "off" : "polite"} className="min-w-0 flex-1 text-sm font-medium text-slate-700">
          {getProjectContent(active, lang).title}
          <span className="ml-2 whitespace-nowrap text-xs tabular-nums text-slate-500">{activeIndex + 1} / {slides.length}</span>
        </p>
        <div className="flex shrink-0 items-center gap-1.5">
          <button type="button" onClick={() => step(-1)} aria-label={t.previous} className={carouselButton}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setPlaying((value) => !value)} aria-label={playing ? t.pause : t.resume} className={carouselButton}>
            {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => step(1)} aria-label={t.next} className={carouselButton}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

function VisualizationCard({ project, lang, onOpen }: { project: Project; lang: Lang; onOpen: () => void }) {
  const { title, description } = getProjectContent(project, lang);
  const t = text[lang];
  const cover = project.images[0];

  return (
    <article className="min-w-0">
      <button
        type="button"
        onClick={onOpen}
        aria-label={`${t.open}: ${title}`}
        className="group relative block w-full overflow-hidden rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006970] sm:rounded-2xl"
      >
        <div className="relative aspect-square overflow-hidden bg-[#ece7e0]">
          <Image
            src={projectImage(cover, "cover")}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
          />
        </div>
        <span aria-hidden="true" className="absolute right-2.5 top-2.5 flex size-10 items-center justify-center rounded-full bg-white/95 text-[#1d2828] shadow">
          {project.video ? <Play size={16} /> : <ArrowUpRight size={17} />}
        </span>
      </button>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="text-xl font-black tracking-[-0.03em] text-[#182423]">{title}</h3>
        <span className="text-xs font-medium text-slate-600">{project.images.length} {lang === "pl" && project.images.length >= 5 ? "zdjęć" : t.photoCount}{project.video ? ` + ${t.video}` : ""}</span>
      </div>
      <p className="mt-1.5 max-w-[58ch] text-sm leading-6 text-slate-700">{description}</p>
    </article>
  );
}

export default function VisualizationsPage() {
  const { lang } = useLang();
  const t = text[lang];
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <main className="bg-[#efeee9] px-3 py-3 text-slate-900 sm:px-5 sm:py-5">
      <div className="mx-auto max-w-[1320px] rounded-2xl border border-[#dcd8d0] bg-[#fdfcf9] px-4 sm:rounded-[2rem] sm:px-8 lg:px-11">
        <header className="grid items-center gap-6 border-b border-[#dad7cf] py-7 sm:gap-9 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:py-12">
          <div className="min-w-0">
            <h1 className="text-[clamp(2rem,6.6vw,4.7rem)] font-black leading-[1.02] tracking-[-0.055em] text-[#182423] [text-wrap:balance] md:text-[clamp(2.2rem,5vw,4.7rem)]">
              {t.title} <span className="text-[#006970]">{t.accent}</span>
            </h1>
            <p className="mt-4 max-w-[53ch] text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">{t.intro}</p>
            <p className="mt-3 max-w-[53ch] text-sm leading-6 text-slate-600">{t.source}</p>
            <a href="#tekstylia" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1f3331] px-4 py-2 text-sm font-bold text-white hover:bg-[#006970] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006970]">
              {t.jump}<ArrowDown aria-hidden="true" size={16} />
            </a>
          </div>
          <VisualizationCarousel lang={lang} />
        </header>

        <nav aria-label={t.imageNav} className="flex flex-wrap gap-2 border-b border-[#dad7cf] py-4">
          {VISUALIZATION_SECTIONS.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#d5dbd7] px-3.5 text-sm font-semibold text-[#006970] hover:bg-[#edf5f2]">
              {section.title[lang]}<ArrowDown aria-hidden="true" size={14} className="shrink-0" />
            </a>
          ))}
        </nav>

        {VISUALIZATION_SECTIONS.map((section) => (
          <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24 border-b border-[#dad7cf] py-9 sm:py-12 lg:py-16">
            <h2 id={`${section.id}-title`} className="text-[clamp(1.75rem,4.8vw,3.2rem)] font-black leading-[1.1] tracking-[-0.045em] text-[#182423]">{section.title[lang]}</h2>
            <p className="mt-2 max-w-[70ch] text-sm leading-6 text-slate-700 sm:text-base">{section.description[lang]}</p>
            <div className="mt-6 grid items-start gap-x-6 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
              {section.projects.map((project) => (
                <VisualizationCard key={project.slug} project={project} lang={lang} onOpen={() => setSelectedProject(project)} />
              ))}
            </div>
          </section>
        ))}

        <footer className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1 py-5">
          <Link href="/projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#006970] underline-offset-4 hover:underline">{t.projects}<ArrowUpRight aria-hidden="true" size={16} /></Link>
          <Link href="/#kontakt" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#006970] underline-offset-4 hover:underline">{t.contact}<ArrowUpRight aria-hidden="true" size={16} /></Link>
        </footer>
      </div>

      {selectedProject && <ProjectPreviewModal project={selectedProject} lang={lang} onClose={() => setSelectedProject(null)} />}
    </main>
  );
}
