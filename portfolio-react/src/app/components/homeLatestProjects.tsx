"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "./projects";
import { useLang } from "./languageProvider";
import ProjectPreviewModal from "./ProjectPreviewModal";
import { getProjectContent, projectCategory, ProjectCover, projectImage } from "./projectMedia";

const featured = [
  {
    slug: "StruvoriaFlux",
    pl: "W broszurze najpierw pokazuję, gdzie stosuje się membranę, a potem zestawiam trzy warianty, żeby ułatwić ich porównanie. Reklama na Instagramie sprowadza ten komunikat do jednej obietnicy i trzech korzyści.",
    en: "The brochure shows where the membrane is used, then lays out three variants for comparison. The Instagram ad condenses the same message into one promise and three benefits.",
  },
  {
    slug: "mollerspa",
    pl: "Ciemne opakowania i złote akcenty budują charakter marki premium. Spójna paleta łączy wizualizacje produktów z różnych kategorii.",
    en: "Dark packaging and gold accents set a premium tone, while a consistent palette ties together mockups from different product categories.",
  },
  {
    slug: "fluo",
    pl: "Każdy smak dostał własną paletę, a wspólny układ etykiet łączy je w jedną serię. Tę samą kolorystykę wykorzystałam w spocie.",
    en: "Each flavor has its own palette, and a shared label layout ties the range together. The video ad carries those colors into motion.",
  },
].flatMap((item) => {
  const project = PROJECTS.find(({ slug }) => slug === item.slug);
  return project ? [{ ...item, project }] : [];
});

export default function HomeLatestProjects() {
  const { lang } = useLang();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const t = lang === "pl"
    ? {
        all: "Zobacz wszystkie projekty",
        open: "Zobacz realizację",
        struvoria: "Obejrzyj broszurę i reklamę",
        contact: "Porozmawiajmy o współpracy",
      }
    : {
        all: "View all projects",
        open: "View project",
        struvoria: "View the brochure and ad",
        contact: "Let’s talk about working together",
      };

  return (
    <>
      <div className="grid gap-x-6 gap-y-8 md:grid-cols-2 lg:gap-x-8 lg:gap-y-10">
        {featured.map(({ project, pl, en }) => {
          const { title } = getProjectContent(project, lang);
          const isStruvoria = project.slug === "StruvoriaFlux";
          return (
            <article
              key={project.slug}
              id={isStruvoria ? "struvoria" : undefined}
              className={isStruvoria
                ? "grid min-w-0 scroll-mt-24 overflow-hidden rounded-2xl border border-[#dcd5cb] bg-[#eee8df] md:col-span-2 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:rounded-[2rem]"
                : "min-w-0"}
            >
              {isStruvoria ? (
                <div className="relative aspect-square overflow-hidden md:aspect-auto md:h-full md:min-h-80">
                  <Image
                    src={projectImage("/FluxStruvoria.png", "preview")}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 48vw, 100vw"
                    className="object-cover object-center"
                  />
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`${t.open} ${title}`}
                  className="group relative block w-full min-w-0 rounded-[1.1rem] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006970]"
                >
                  <ProjectCover project={project} lang={lang} />
                </button>
              )}
              <div className={isStruvoria ? "self-center p-5 sm:p-8 lg:p-12" : "pt-4"}>
                <p className="text-xs font-bold tracking-wide text-[#006970]">{projectCategory(project, lang)}</p>
                <h3 className="mt-1.5 text-2xl font-black tracking-[-0.035em] text-black sm:text-3xl">{title}</h3>
                <p className="mt-2 max-w-[50ch] text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">{lang === "pl" ? pl : en}</p>
                {isStruvoria && (
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1f2221] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#006970] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006970]"
                    >
                      {t.struvoria}
                      <ArrowUpRight aria-hidden="true" size={16} className="shrink-0" />
                    </button>
                    <a href="#kontakt" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#006970] underline-offset-4 hover:underline">
                      {t.contact}
                    </a>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-9 flex justify-center">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-black/20 px-5 py-2 text-sm font-semibold text-slate-900 transition-colors hover:border-[#006970] hover:text-[#006970]"
        >
          {t.all}
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
      </div>

      {selectedProject && (
        <ProjectPreviewModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}
