import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/clinicData';
import { GallerySpaceVisual, type SpaceMotif } from '../components/ClinicVisuals';

function resolveGalleryMotif(item: GalleryItem): SpaceMotif {
  if (item.placeholderMotif) return item.placeholderMotif;
  if (item.id.includes('reception')) return 'reception';
  if (item.id.includes('sterilisation')) return 'sterilisation';
  if (item.id.includes('kids')) return 'kids';
  if (item.id.includes('imaging')) return 'imaging';
  if (item.id.includes('entrance') || item.id.includes('exterior')) return 'exterior';
  return 'operatory';
}

type GalleryFilter = 'All' | GalleryItem['category'];

const FILTERS: GalleryFilter[] = ['All', 'Patient Areas', 'Clinical Suites'];

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const currentLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const closeLightbox = () => {
    setLightboxIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  // Focus close button on open and support Escape / Arrow navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleFilterChange = (filter: GalleryFilter) => {
    setActiveFilter(filter);
    setLightboxIndex(null);
  };

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-sm font-medium text-teal-800">
            Clinic Gallery <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span> Replaceable Photo Placeholders
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight text-slate-900">
            A calm, uncluttered space designed to put you at ease.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Select any tile below to inspect it in the lightbox view. These clearly labelled
            placeholders represent clinic interior spaces only—no stock photos of people and no
            before/after clinical photos are used.
          </p>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter clinic spaces"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(filter)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Grid */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, index) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-teal-600/70 flex flex-col"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    lastTriggerRef.current = e.currentTarget;
                    setLightboxIndex(index);
                  }}
                  aria-label={`Open lightbox for ${item.title}`}
                  className="relative block w-full text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-teal-700"
                >
                  <GallerySpaceVisual
                    motif={resolveGalleryMotif(item)}
                    altText={item.altText}
                    imageUrl={item.image?.src}
                    width={item.image?.width}
                    height={item.image?.height}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 text-slate-700 border border-slate-200 transition-transform duration-150 group-hover:scale-105 group-hover:text-teal-700"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <figcaption className="flex-1 flex flex-col justify-between p-5 border-t border-slate-200">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {item.badgeLabel} <span aria-hidden="true" className="mx-1">·</span> {item.category}
                    </p>
                    <h2 className="mt-1.5 font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.caption}
                    </p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    Replace with clinic photo · {item.recommendedRatio}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {currentLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div>
                <p className="text-xs font-medium text-slate-500 tabular-nums">
                  {lightboxIndex + 1} of {filteredItems.length}{' '}
                  <span aria-hidden="true" className="mx-1">·</span>{' '}
                  {currentLightboxItem.badgeLabel}
                </p>
                <h2
                  id="lightbox-title"
                  className="font-display text-base sm:text-lg font-bold text-slate-900"
                >
                  {currentLightboxItem.title}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Visual Stage */}
            <div className="bg-slate-50">
              <GallerySpaceVisual
                motif={resolveGalleryMotif(currentLightboxItem)}
                altText={currentLightboxItem.altText}
                imageUrl={currentLightboxItem.image?.src}
                width={currentLightboxItem.image?.width}
                height={currentLightboxItem.image?.height}
              />
            </div>

            {/* Caption & Navigation Controls */}
            <div className="border-t border-slate-200 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="max-w-xl">
                <p className="text-sm leading-relaxed text-slate-700">
                  {currentLightboxItem.caption}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Photo slot ready for replacement ({currentLightboxItem.recommendedRatio})
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredItems.length) %
                        filteredItems.length
                    )
                  }
                  aria-label="Previous clinic space"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                  }
                  aria-label="Next clinic space"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
