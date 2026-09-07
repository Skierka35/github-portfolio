"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, TAG_LABELS, type Project } from "./projects";
import { useLang } from "./languageProvider";
import ProjectPreviewModal from "./ProjectPreviewModal";

const FEATURED_SLUGS = [
  "powercharge",
  "nexfuel",
  "mollerspa",
  "glimmerstone",
  "fluo",
  "scarymovienight",
];

function getProjectContent(project: Project, lang: "pl" | "en") {
  return {
    title: lang === "en" ? project.titleEn ?? project.title : project.title,
    description:
      lang === "en"
        ? project.descriptionEn ?? project.description
        : project.description,
  };
}

export default function HomeLatestProjects() {
  const { lang } = useLang();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) =>
        PROJECTS.find((project) => project.slug === slug),
      ).filter((project): project is Project => Boolean(project)),
    [],
  );

  const t =
    lang === "pl"
      ? {
          all: "Zobacz wszystkie projekty",
          open: "Otwórz projekt",
          noPreview: "Brak podglądu",
        }
      : {
          all: "View all projects",
          open: "Open project",
          noPreview: "No preview",
        };

  return (
    <>
      <div className="grid gap-x-5 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => {
          const { title, description } = getProjectContent(project, lang);
          const cover = project.thumbnail ?? project.images[0] ?? null;
          const category = project.tags[0]
            ? TAG_LABELS[project.tags[0]][lang]
            : "";

          return (
            <article key={project.slug} className="group min-w-0">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="block w-full text-left"
                aria-label={`${t.open}: ${title}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-slate-100">
                  {project.video ? (
                    <video
                      src={project.video}
                      poster={cover ?? undefined}
                      muted
                      loop
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                    />
                  ) : cover ? (
                    <Image
                      src={cover}
                      alt={title}
                      fill
                      sizes="(min-width: 1280px) 31vw, (min-width: 768px) 48vw, 100vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.025]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-slate-400">
                      {t.noPreview}
                    </div>
                  )}
                  <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-black opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                <div className="pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[#006970]">
                      {category}
                    </p>
                    <span className="font-mono text-[9px] text-slate-300">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-2 text-2xl font-black tracking-[-0.035em] text-black">
                    {title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </div>
              </button>
            </article>
          );
        })}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/projects"
          className="inline-flex items-center gap-3 border border-black/15 px-5 py-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-900 transition hover:border-[#006970] hover:text-[#006970]"
        >
          {t.all}
          <ArrowUpRight size={15} />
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
