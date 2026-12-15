"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { GALLERY_PHOTOS } from "@/lib/site-data";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./Icons";

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const commonAreas = GALLERY_PHOTOS.map((photo, index) => ({
    ...photo,
    index,
  })).filter((p) => p.group === "condominio");

  const interiorStandard = GALLERY_PHOTOS.map((photo, index) => ({
    ...photo,
    index,
  })).filter((p) => p.group === "acabamento");

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex]);

  return (
    <section id="imagens" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-brand-subtle px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
            Fotos reais
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink-title sm:text-4xl">
            Conheça o condomínio e o padrão das unidades
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-body">
            Separamos as fotos das áreas comuns dos exemplos de acabamento
            padrão de ~25 m². Clique em qualquer imagem para ampliar.
          </p>
        </div>

        {/* Grupo 1: Áreas comuns */}
        <div className="mt-10">
          <h3 className="font-display text-lg font-semibold text-ink-title">
            Áreas comuns do condomínio
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            Fachada, entrada com portão eletrônico e áreas de circulação.
          </p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {commonAreas.map((photo) => (
              <figure key={photo.src} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(photo.index)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-surface-border bg-surface-subtle text-left focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                <figcaption className="mt-2 text-xs font-medium text-ink-muted">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Grupo 2: Acabamento padrão ~25 m² */}
        <div className="mt-12">
          <h3 className="font-display text-lg font-semibold text-ink-title">
            Exemplos de acabamento padrão (~25 m²)
          </h3>
          <p className="mt-1 text-sm text-ink-muted">
            Fotos ilustrativas do padrão construtivo das unidades (para fotos
            específicas de cada apartamento de temporada, acesse o anúncio no
            Airbnb acima).
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {interiorStandard.map((photo) => (
              <figure key={photo.src} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedIndex(photo.index)}
                  className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-surface-border bg-surface-subtle text-left focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
                <figcaption className="mt-2 text-xs font-medium text-ink-muted">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada da galeria"
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Fechar galeria"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25"
          >
            <CloseIcon className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (selectedIndex - 1 + GALLERY_PHOTOS.length) %
                  GALLERY_PHOTOS.length
              );
            }}
            aria-label="Foto anterior"
            className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-black"
          >
            <div className="relative h-[75vh] w-full">
              <Image
                src={GALLERY_PHOTOS[selectedIndex].src}
                alt={GALLERY_PHOTOS[selectedIndex].alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
            <div className="flex items-center justify-between bg-ink-title px-4 py-3 text-xs text-white sm:text-sm">
              <span>{GALLERY_PHOTOS[selectedIndex].caption}</span>
              <span className="ml-4 shrink-0 font-medium text-white/75">
                {selectedIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % GALLERY_PHOTOS.length);
            }}
            aria-label="Próxima foto"
            className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
}
