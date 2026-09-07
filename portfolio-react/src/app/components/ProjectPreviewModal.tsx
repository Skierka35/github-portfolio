"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TAG_LABELS, type Project } from "../components/projects";

type Lang = "pl" | "en";

type ProjectPreviewModalProps = {
  project: Project;
  lang: Lang;
  onClose: () => void;
};

function getProjectContent(project: Project, lang: Lang) {
  const isEnglish = lang === "en";

  return {
    title: isEnglish
      ? project.titleEn ?? project.title
      : project.title,

    description: isEnglish
      ? project.descriptionEn ?? project.description
      : project.description,

    scope: isEnglish
      ? project.scopeEn ?? project.scope ?? []
      : project.scope ?? [],
  };
}

export default function ProjectPreviewModal({
  project,
  lang,
  onClose,
}: ProjectPreviewModalProps) {
  const { title, description, scope } = getProjectContent(project, lang);

  const images = project.images;
  const imageCount = images.length;

  const [activeIndex, setActiveIndex] = useState(0);

  const hasMultipleImages = imageCount > 1 && !project.video;
  const activeImage = images[activeIndex];

  const projectHref = project.caseStudy
    ? `/projects/${project.slug}`
    : project.link;

  const isExternalLink = !project.caseStudy && Boolean(project.link);

  const showDescription = Boolean(description.trim());
  const showScope = scope.length > 0;

  const goToPrevImage = useCallback(() => {
    if (imageCount === 0) {
      return;
    }

    setActiveIndex(
      (currentIndex) =>
        (currentIndex - 1 + imageCount) % imageCount,
    );
  }, [imageCount]);

  const goToNextImage = useCallback(() => {
    if (imageCount === 0) {
      return;
    }

    setActiveIndex(
      (currentIndex) =>
        (currentIndex + 1) % imageCount,
    );
  }, [imageCount]);

  useEffect(() => {
    setActiveIndex(0);
  }, [project.id]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (!hasMultipleImages) {
        return;
      }

      if (event.key === "ArrowLeft") {
        goToPrevImage();
      }

      if (event.key === "ArrowRight") {
        goToNextImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    goToNextImage,
    goToPrevImage,
    hasMultipleImages,
    onClose,
  ]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const handleBackdropClick = (
    event: React.MouseEvent<HTMLDivElement>,
  ) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm md:p-8"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`project-modal-title-${project.id}`}
    >
      <div className="relative grid max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-2xl border border-black/10 bg-white shadow-2xl lg:max-h-[90vh] lg:grid-cols-[1.2fr_0.8fr] lg:overflow-hidden">
        <section className="min-h-[320px] border-b border-black/10 lg:min-h-0 lg:border-b-0 lg:border-r">
          <div className="relative h-[38vh] min-h-[260px] max-h-[440px] w-full bg-black/5 sm:h-[44vh] lg:h-[90vh] lg:max-h-none">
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
                  className="absolute left-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-slate-900 shadow-md backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 md:flex"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={goToNextImage}
                  aria-label={
                    lang === "pl"
                      ? "Następne zdjęcie"
                      : "Next image"
                  }
                  className="absolute right-4 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/90 text-slate-900 shadow-md backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 md:flex"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </>
            )}

            {project.video ? (
              <video
                src={project.video}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              >
                {lang === "pl"
                  ? "Twoja przeglądarka nie obsługuje odtwarzania wideo."
                  : "Your browser does not support video playback."}
              </video>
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
              <p className="mb-3 text-xs uppercase tracking-wide text-slate-500">
                {lang === "pl" ? "Podglądy" : "Previews"}
              </p>

              <div className="flex gap-3 overflow-x-auto pb-2">
                {images.map((src, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <button
                      key={`${src}-${index}`}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-label={`${
                        lang === "pl" ? "Podgląd" : "Preview"
                      } ${index + 1}`}
                      aria-pressed={isActive}
                      className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                        isActive
                          ? "border-black/40 ring-2 ring-black/10"
                          : "border-black/10 hover:border-black/25"
                      }`}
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
        </section>

        <aside className="p-5 sm:p-6 lg:max-h-[90vh] lg:overflow-y-auto lg:p-8">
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
              className="shrink-0 rounded-lg border border-black/10 px-3 py-2 text-sm text-slate-700 transition hover:border-black/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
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
            <section className="mt-8 border-t border-black/10 pt-6">
              <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-slate-500">
                {lang === "pl"
                  ? "Zakres projektu"
                  : "Project scope"}
              </h4>

              <ul className="space-y-3 text-sm leading-relaxed text-slate-600">
                {scope.map((item, index) => (
                  <li
                    key={`${item}-${index}`}
                    className="flex gap-3"
                  >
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
            </section>
          )}

          {projectHref && (
            <div className="mt-8">
              <Link
                href={projectHref}
                target={isExternalLink ? "_blank" : undefined}
                rel={
                  isExternalLink
                    ? "noopener noreferrer"
                    : undefined
                }
                className="inline-flex items-center justify-center rounded-lg bg-black px-5 py-3 font-medium text-white transition hover:bg-black/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
              >
                {lang === "pl"
                  ? "Zobacz projekt"
                  : "View project"}
              </Link>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}