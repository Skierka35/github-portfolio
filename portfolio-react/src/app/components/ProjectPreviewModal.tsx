"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TAG_LABELS, type Project } from "./projects";
import { getProjectContent, projectImage } from "./projectMedia";
import type { Lang } from "./languageProvider";

const text = {
  pl: {
    close: "Zamknij", prev: "Poprzedni obraz", next: "Następny obraz",
    zoom: "Powiększ", shrink: "Dopasuj", hint: "Przewiń obraz, aby zobaczyć szczegóły.",
    images: "Podglądy", image: "Obraz", noPreview: "Brak podglądu", scope: "Zakres projektu",
    open: "Zobacz projekt", video: "Odtwórz film", back: "Wróć do zdjęć",
  },
  en: {
    close: "Close", prev: "Previous image", next: "Next image",
    zoom: "Zoom in", shrink: "Fit image", hint: "Scroll the image to see the details.",
    images: "Previews", image: "Image", noPreview: "No preview", scope: "Project scope",
    open: "View project", video: "Play video", back: "Back to images",
  },
} as const;

const buttonClass = "inline-flex min-h-11 items-center justify-center rounded-lg border border-black/15 bg-white px-3 text-sm font-medium text-slate-800 hover:border-black/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900";

export default function ProjectPreviewModal({
  project, lang, onClose,
}: {
  project: Project;
  lang: Lang;
  onClose: () => void;
}) {
  const { title, description, scope } = getProjectContent(project, lang);
  const t = text[lang];
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const projectHref = project.caseStudy ? `/projects/${project.slug}` : project.link;
  const external = !project.caseStudy && Boolean(project.link);
  const image = project.images[activeIndex] ?? project.thumbnail;
  const imageLabel = image ? project.imageLabels?.[image]?.[lang] : undefined;
  const multiple = project.images.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  function selectImage(index: number) {
    setActiveIndex((index + project.images.length) % project.images.length);
    setZoomed(false);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-preview-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (!multiple || zoomed || playingVideo) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          selectImage(activeIndex + (event.key === "ArrowLeft" ? -1 : 1));
        }
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-6xl overflow-y-auto overscroll-contain rounded-2xl bg-white text-slate-900 shadow-2xl backdrop:bg-black/70"
    >
      <div>
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-black/10 bg-white px-4 py-2 sm:px-6">
          <h2 id="project-preview-title" className="min-w-0 break-words text-lg font-bold sm:text-2xl">{title}</h2>
          <button ref={closeRef} type="button" onClick={onClose} className={`${buttonClass} shrink-0`}>
            {t.close}
          </button>
        </header>

        <div className="grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <section aria-label={t.images} className="min-w-0 border-b border-black/10 lg:border-b-0 lg:border-r">
            {playingVideo && project.video ? (
              <video
                src={project.video}
                controls
                autoPlay
                playsInline
                preload="none"
                poster={project.thumbnail ? projectImage(project.thumbnail, "preview") : undefined}
                aria-label={title}
                className={project.videoAspect === "portrait"
                  ? "mx-auto block aspect-[9/16] max-h-[65dvh] w-full bg-black object-contain"
                  : "aspect-video max-h-[60dvh] w-full bg-black"}
              />
            ) : image ? (
              <div
                key={`${image}-${zoomed}`}
                tabIndex={zoomed ? 0 : undefined}
                aria-label={zoomed ? t.hint : undefined}
                className={zoomed ? "max-h-[55dvh] overflow-auto bg-slate-100" : "relative h-[40dvh] min-h-48 max-h-[34rem] bg-slate-100 lg:h-[55dvh]"}
              >
                {zoomed ? (
                  <Image
                    src={projectImage(image, "detail")}
                    alt={imageLabel ?? title}
                    width={1600}
                    height={1600}
                    className="h-auto w-[235%] max-w-none lg:w-[175%]"
                  />
                ) : (
                  <Image
                    src={projectImage(image, "preview")}
                    alt={imageLabel ?? title}
                    fill
                    loading="eager"
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-contain"
                  />
                )}
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center bg-slate-900 px-6 text-center font-bold text-white">
                {project.video ? title : t.noPreview}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 px-4 py-3">
              {project.video && !playingVideo && (
                <button type="button" className={buttonClass} onClick={() => setPlayingVideo(true)}>{t.video}</button>
              )}
              {image && playingVideo && (
                <button type="button" className={buttonClass} onClick={() => setPlayingVideo(false)}>{t.back}</button>
              )}
              {image && !playingVideo && (
                <button type="button" className={buttonClass} aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)}>
                  {zoomed ? t.shrink : t.zoom}
                </button>
              )}
              {multiple && !playingVideo && (
                <div className="flex shrink-0 items-center gap-2">
                  <button type="button" className={buttonClass} aria-label={t.prev} onClick={() => selectImage(activeIndex - 1)}><ChevronLeft size={18} /></button>
                  <span className="text-sm tabular-nums" aria-live="polite">{activeIndex + 1} / {project.images.length}</span>
                  <button type="button" className={buttonClass} aria-label={t.next} onClick={() => selectImage(activeIndex + 1)}><ChevronRight size={18} /></button>
                </div>
              )}
              {imageLabel && !playingVideo && <p className="w-full text-sm font-medium text-slate-700" aria-live="polite">{imageLabel}</p>}
              {zoomed && !playingVideo && <p className="w-full text-sm text-slate-600">{t.hint}</p>}
            </div>

            {multiple && !playingVideo && (
              <div className="flex gap-2 overflow-x-auto px-4 pb-4">
                {project.images.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => selectImage(index)}
                    aria-label={project.imageLabels?.[src]?.[lang] ?? `${t.image} ${index + 1}`}
                    aria-pressed={index === activeIndex}
                    className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-black/15 focus-visible:outline-2 focus-visible:-outline-offset-2 aria-pressed:border-2 aria-pressed:border-slate-900"
                  >
                    <Image src={projectImage(src, "thumb")} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </section>

          <div className="min-w-0 p-4 sm:p-6">
            <ul className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-lg border border-black/10 bg-black/5 px-3 py-1 text-xs text-slate-700">
                  {TAG_LABELS[tag][lang]}
                </li>
              ))}
            </ul>
            {description && <p className="mt-4 whitespace-pre-line leading-relaxed text-slate-700">{description}</p>}
            {scope.length > 0 && (
              <section className="mt-6 border-t border-black/10 pt-5">
                <h3 className="font-semibold">{t.scope}</h3>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">
                  {scope.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            )}
            {projectHref && (
              <Link
                href={projectHref}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-black px-4 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                {t.open}
              </Link>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
