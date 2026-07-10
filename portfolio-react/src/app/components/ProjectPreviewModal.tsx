"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TAG_LABELS, type Project } from "../components/projects";

type Lang = "pl" | "en";

function getProjectContent(project: Project, lang: Lang) {
  return {
    title: lang === "en" ? project.titleEn ?? project.title : project.title,
    description:
      lang === "en"
        ? project.descriptionEn ?? project.description
        : project.description,
    scope:
      lang === "en"
        ? project.scopeEn ?? project.scope ?? []
        : project.scope ?? [],
  };
}

export default function ProjectPreviewModal({
  project,
  lang,
  onClose,
}: {
  project: Project;
  lang: Lang;
  onClose: () => void;
}) {
  const { title, description, scope } = getProjectContent(project, lang);

  const images = project.images ?? [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project.id]);

  const hasMultipleImages = images.length > 1 && !project.video;

  const goToPrevImage = () => {
    if (images.length === 0) return;

    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToNextImage = () => {
    if (images.length === 0) return;

    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (!project.video && images.length > 1) {
        if (event.key === "ArrowLeft") {
          goToPrevImage();
        }

        if (event.key === "ArrowRight") {
          goToNextImage();
        }
      }
    };

    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, [images.length, project.video, onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const activeImage = images[activeIndex];

  const showDescription = Boolean(description?.trim());
  const showScope = scope.length > 0;
  const showActions = Boolean(project.caseStudy || project.link);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`project-modal-title-${project.id}`}
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative grid max-h-[90vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-black/10 bg-white shadow-2xl lg:grid-cols-[1.2fr_0.8fr]"
      >
        <div className="min-h-[320px] border-b border-black/10 lg:min-h-0 lg:border-b-0 lg:border-r">
          <div className="relative h-[46vh] max-h-[520px] w-full bg-black/5 lg:h-[90vh] lg:max-h-none">
            {hasMultipleImages && (
              <>
                <button
                  type="button"
                  onClick={goToPrevImage}
                  aria-label={
                    lang === "pl"
                      ? "Poprzednie zdjęcie"
                      : "Previous image"
                  }
                  className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-slate-900 shadow-md backdrop-blur transition hover:bg-white md:flex"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={goToNextImage}
                  aria-label={
                    lang === "pl" ? "Następne zdjęcie" : "Next image"
                  }
                  className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-slate-900 shadow-md backdrop-blur transition hover:bg-white md:flex"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}

            {project.video ? (
              <video
                src={project.video}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
            ) : activeImage ? (
              <Image
                src={activeImage}
                alt={title}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-contain"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-slate-500">
                {lang === "pl" ? "Brak podglądu" : "No preview"}
              </div>
            )}
          </div>

          {hasMultipleImages && (
            <div className="px-4 py-4">
              <div className="mb-3 text-xs uppercase tracking-wide text-slate-500">
                {lang === "pl" ? "Podglądy" : "Previews"}
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((src, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <button
                      key={`${src}-${index}`}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
                        isActive
                          ? "border-black/40 ring-2 ring-black/10"
                          : "border-black/10 hover:border-black/25"
                      }`}
                      aria-label={`${
                        lang === "pl" ? "Podgląd" : "Preview"
                      } ${index + 1}`}
                      aria-pressed={isActive}
                    >
                      <Image
                        src={src}
                        alt={`${title} ${index + 1}`}
                        fill
                        sizes="96px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <aside className="max-h-[90vh] overflow-y-auto p-6 lg:p-8">
          <div className="flex items-start justify-between gap-4">
            <h3
              id={`project-modal-title-${project.id}`}
              className="text-2xl font-semibold text-slate-900"
            >
              {title}
            </h3>

            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-lg border border-black/10 px-3 py-2 text-sm text-slate-700 transition hover:border-black/25"
            >
              {lang === "pl" ? "Zamknij" : "Close"}
            </button>
          </div>

          {project.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-black/10 bg-black/5 px-3 py-1 text-xs text-slate-700"
                >
                  {TAG_LABELS[tag][lang]}
                </span>
              ))}
            </div>
          )}

          {showDescription && (
            <p className="mt-5 whitespace-pre-line leading-relaxed text-slate-600">
              {description}
            </p>
          )}

          {showScope && (
            <div className="mt-8 border-t border-black/10 pt-6">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                {lang === "pl" ? "Zakres projektu" : "Project scope"}
              </p>

              <ul className="space-y-3 text-sm leading-relaxed text-slate-600">
                {scope.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[2px] text-teal-700"
                    >
                      •
                    </span>

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {showActions && (
          <div className="mt-8">
            <Link
              href={
                project.caseStudy
                  ? `/projects/${project.slug}`
                  : project.link ?? "#"
              }
              target={!project.caseStudy && project.link ? "_blank" : undefined}
              rel={
                !project.caseStudy && project.link
                  ? "noopener noreferrer"
                  : undefined
              }
              className="inline-block rounded-lg bg-black px-5 py-3 font-medium text-white transition hover:bg-black/90"
            >
              {lang === "pl" ? "Zobacz projekt" : "View project"}
            </Link>
          </div>
        )}
        </aside>
      </div>
    </div>
  );
}