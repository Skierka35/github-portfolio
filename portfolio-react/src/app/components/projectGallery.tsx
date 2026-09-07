"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  PROJECTS,
  TAGS,
  TAG_LABELS,
  type Project,
  type FilterTag,
} from "./projects";
import { useLang } from "./languageProvider";
import ProjectPreviewModal from "./ProjectPreviewModal";

type Lang = "pl" | "en";

function getProjectContent(project: Project, lang: Lang) {
  return {
    title: lang === "en" ? project.titleEn ?? project.title : project.title,
    description:
      lang === "en"
        ? project.descriptionEn ?? project.description
        : project.description,
  };
}

function ProjectCard({
  project,
  lang,
  onOpen,
}: {
  project: Project;
  lang: Lang;
  onOpen: () => void;
}) {
  const { title, description } = getProjectContent(project, lang);
  const cover = project.thumbnail ?? project.images[0] ?? null;
  const category = project.tags[0] ? TAG_LABELS[project.tags[0]][lang] : "";

  return (
    <article className="group min-w-0">
      <button type="button" onClick={onOpen} className="block w-full text-left">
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
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-[1.025]"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">
              {lang === "pl" ? "Brak podglądu" : "No preview"}
            </div>
          )}
          <span className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-black opacity-0 shadow-sm backdrop-blur transition group-hover:opacity-100">
            <ArrowUpRight size={17} />
          </span>
        </div>

        <div className="pt-4">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.24em] text-[#006970]">
            {category}
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-[-0.035em] text-black sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
            {description}
          </p>
        </div>
      </button>
    </article>
  );
}

export default function Portfolio() {
  const { lang } = useLang();
  const searchParams = useSearchParams();
  const [activeTag, setActiveTag] = useState<FilterTag>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const tagFromUrl = searchParams.get("tag") as FilterTag | null;
    if (tagFromUrl && TAGS.includes(tagFromUrl)) {
      setActiveTag(tagFromUrl);
    }
  }, [searchParams]);

  const filteredProjects = useMemo(() => {
    if (activeTag === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.tags.includes(activeTag));
  }, [activeTag]);

  const heading = lang === "pl" ? "Wszystkie projekty" : "All projects";
  const subtitle =
    lang === "pl"
      ? "Pełniejsze archiwum realizacji. Użyj filtrów, jeśli szukasz konkretnego rodzaju pracy."
      : "A broader archive of my work. Use the filters to browse a specific area.";

  return (
    <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="max-w-3xl">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.32em] text-[#006970]">
          Portfolio
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-[-0.045em] text-black sm:text-6xl">
          {heading}
        </h1>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
          {subtitle}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2 sm:mt-10">
        {TAGS.map((tagId) => {
          const isActive = activeTag === tagId;
          return (
            <button
              key={tagId}
              type="button"
              onClick={() => setActiveTag(tagId)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? "border-black bg-black text-white"
                  : "border-black/10 bg-white text-slate-700 hover:border-[#006970] hover:text-[#006970]"
              }`}
            >
              {TAG_LABELS[tagId][lang]}
            </button>
          );
        })}
      </div>

      <div
        ref={gridRef}
        className="mt-10 grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-2"
      >
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            lang={lang}
            onOpen={() => setSelectedProject(project)}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectPreviewModal
          project={selectedProject}
          lang={lang}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
