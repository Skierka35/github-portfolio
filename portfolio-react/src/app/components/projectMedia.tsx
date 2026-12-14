"use client";

import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";
import { TAG_LABELS, type Project } from "./projects";
import manifest from "./projectMediaManifest.json";
import type { Lang } from "./languageProvider";

export function getProjectContent(project: Project, lang: Lang) {
  return lang === "en"
    ? {
        title: project.titleEn ?? project.title,
        description: project.descriptionEn ?? project.description,
        scope: project.scopeEn ?? project.scope ?? [],
      }
    : { title: project.title, description: project.description, scope: project.scope ?? [] };
}

export function projectImage(path: string, variant: "thumb" | "cover" | "preview" | "detail") {
  if (!manifest[variant].includes(path)) return path;
  const filename = path.slice(path.lastIndexOf("/") + 1);
  return `/portfolio-media/${variant}/${encodeURIComponent(filename)}.webp`;
}

export function ProjectCover({ project, lang }: { project: Project; lang: Lang }) {
  const cover = project.thumbnail ?? project.images[0];
  const { title } = getProjectContent(project, lang);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-slate-100">
      {cover ? (
        <Image
          src={projectImage(cover, "cover")}
          alt=""
          fill
          sizes="(min-width: 768px) 48vw, 100vw"
          className="object-cover transition duration-500 motion-safe:group-hover:scale-[1.025]"
        />
      ) : (
        <span aria-hidden="true" className="flex h-full items-center justify-center bg-slate-900 p-6 text-center text-2xl font-bold text-white">
          {title}
        </span>
      )}
      <span aria-hidden="true" className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-white/95 text-black shadow-sm">
        {project.video ? <Play size={16} /> : <ArrowUpRight size={17} />}
      </span>
    </div>
  );
}

export function projectCategory(project: Project, lang: Lang) {
  return project.format?.[lang] ?? (project.tags[0] ? TAG_LABELS[project.tags[0]][lang] : "");
}
