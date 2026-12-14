"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  PROJECTS,
  TAGS,
  TAG_LABELS,
  type Project,
  type FilterTag,
} from "./projects";
import { useLang, type Lang } from "./languageProvider";
import ProjectPreviewModal from "./ProjectPreviewModal";

import { getProjectContent, projectCategory, ProjectCover } from "./projectMedia";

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
  const category = projectCategory(project, lang);

  return (
    <article className="group min-w-0">
      <button type="button" onClick={onOpen} aria-label={`${lang === "pl" ? "Otwórz projekt" : "Open project"}: ${title}`} className="block w-full text-left">
        <ProjectCover project={project} lang={lang} />
        <div className="pt-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#006970]">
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

function FilterFromUrl({ onChange }: { onChange: (tag: FilterTag) => void }) {
  const searchParams = useSearchParams();
  const tag = searchParams.get("tag");

  useEffect(() => {
    onChange(TAGS.find((item) => item === tag) ?? "all");
  }, [tag, onChange]);

  return null;
}

export default function Portfolio() {
  const { lang } = useLang();
  const [activeTag, setActiveTag] = useState<FilterTag>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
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
      <Suspense fallback={null}><FilterFromUrl onChange={setActiveTag} /></Suspense>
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
              aria-pressed={isActive}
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
