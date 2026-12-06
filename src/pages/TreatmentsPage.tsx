import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { CONFIG, buildWhatsAppUrl } from '../config';
import {
  ROUTES,
  TREATMENTS,
  type RouteId,
  type TreatmentItem,
} from '../data/clinicData';
import { TreatmentIcon } from '../components/ClinicVisuals';

interface TreatmentsPageProps {
  onNavigate: (route: RouteId, query?: string) => void;
}

type CategoryFilter = 'All' | TreatmentItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Preventive',
  'Restorative',
  'Orthodontics & Cosmetic',
  'Paediatric',
];

export function TreatmentsPage({ onNavigate }: TreatmentsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleTreatments =
    selectedCategory === 'All'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === selectedCategory);

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-sm font-medium text-teal-800">
            Treatments <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span> 7 Core Dental Services
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight text-slate-900">
            Clear explanations of our everyday dental treatments.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Every treatment begins with an in-person examination and a calm discussion of options,
            suitability, and estimated fees. Tap &ldquo;Ask about this&rdquo; on any card to message
            our desk directly on WhatsApp.
          </p>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter treatments by category"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleTreatments.map((treatment) => {
              const askWhatsAppUrl = buildWhatsAppUrl(
                `Hello ${CONFIG.businessName}, I would like to ask about ${treatment.name}. Could you please share general consultation details and available timings?`
              );
              const showPhoto = Boolean(treatment.image && !failedImages[treatment.id]);

              return (
                <article
                  key={treatment.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors hover:border-teal-600/60"
                >
                  <div>
                    {showPhoto && treatment.image && (
                      <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-50">
                        <img
                          src={treatment.image.src}
                          alt={treatment.image.alt}
                          width={treatment.image.width}
                          height={treatment.image.height}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [treatment.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover block"
                        />
                      </div>
                    )}

                    <div className="p-6 pb-0">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                          <TreatmentIcon iconKey={treatment.iconKey} className="h-5 w-5" />
                        </div>
                        <span className="text-xs font-medium text-slate-500">
                          {treatment.category}
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-xl font-bold text-slate-900">
                        {treatment.name}
                      </h2>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {treatment.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <p className="text-xs text-slate-500">{treatment.visitNote}</p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <a
                          href={askWhatsAppUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-teal-800"
                        >
                          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Ask about this</span>
                        </a>

                        <a
                          href={`${ROUTES['book-appointment'].hash}?treatment=${encodeURIComponent(treatment.name)}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(
                              'book-appointment',
                              `treatment=${encodeURIComponent(treatment.name)}`
                            );
                          }}
                          className="text-xs sm:text-sm font-semibold text-slate-700 hover:text-teal-800 hover:underline whitespace-nowrap"
                        >
                          Book visit →
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* How Every Consultation Works */}
          <div className="mt-14 pt-12 border-t border-slate-200">
            <p className="text-sm font-medium text-teal-800">Before Any Procedure</p>
            <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-900">
              How we discuss your care and fees
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                <p className="font-display text-xs font-bold text-teal-700 tabular-nums">01.</p>
                <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                  Listen &amp; Examine
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  We begin with your questions and a gentle visual exam—taking X-rays only when
                  clinically helpful.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                <p className="font-display text-xs font-bold text-teal-700 tabular-nums">02.</p>
                <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                  Explain Options in Plain Language
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Your dentist outlines suitable treatment paths, expected visits, and preventive
                  steps without jargon.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                <p className="font-display text-xs font-bold text-teal-700 tabular-nums">03.</p>
                <h3 className="mt-2 font-display text-base font-bold text-slate-900">
                  Written Estimate First
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  You receive an itemised fee estimate beforehand and decide at your own pace with
                  no pressure.
                </p>
              </div>
            </div>
          </div>

          {/* General Information / Non-Diagnosis Disclaimer */}
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm leading-relaxed text-slate-600">
            <p className="font-semibold text-slate-900">Important clinical note</p>
            <p className="mt-1.5">{CONFIG.medicalDisclaimer}</p>
            <p className="mt-2 text-xs text-slate-500">
              Treatment plans, timelines, and outcomes vary from person to person depending on oral
              health and individual clinical findings. No specific clinical outcome is guaranteed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
