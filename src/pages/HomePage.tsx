import React, { useState } from 'react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { CONFIG } from '../config';
import {
  CLINIC_IMAGES,
  FAQ_ITEMS,
  ROUTES,
  TREATMENTS,
  TRUST_POINTS,
  type RouteId,
} from '../data/clinicData';
import { HeroClinicVisual, TreatmentIcon } from '../components/ClinicVisuals';
import { FaqAccordion } from '../components/FaqAccordion';

interface HomePageProps {
  onNavigate: (route: RouteId, query?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedTreatmentImgs, setFailedTreatmentImgs] = useState<Record<string, boolean>>({});

  const featuredTreatment = TREATMENTS[0]; // Dental Check-ups
  const secondaryTreatments = [
    TREATMENTS[1], // Cleaning & Scaling
    TREATMENTS[3], // Root Canal Treatment
    TREATMENTS[4], // Braces & Clear Aligners
    TREATMENTS[6], // Kids Dentistry
  ];

  return (
    <div className="page-enter">
      {/* Hero Section */}
      {!heroImgFailed ? (
        <section className="border-b border-slate-200 bg-white">
          <div className="relative overflow-hidden bg-slate-900">
            <img
              src={CLINIC_IMAGES.hero.src}
              alt={CLINIC_IMAGES.hero.alt}
              width={CLINIC_IMAGES.hero.width}
              height={CLINIC_IMAGES.hero.height}
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Measured dark teal overlay for WCAG AA+ legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#072B2A]/92 via-[#0B3D3B]/84 to-[#0B3D3B]/62"
            />

            <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-teal-200">
                  Janakpuri, New Delhi <span aria-hidden="true" className="mx-1.5 text-teal-300/60">·</span> Ground-Floor Neighbourhood Clinic
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-white">
                  Calm, careful dental care built around clear conversations.
                </h1>

                <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-100">
                  At {CONFIG.businessName}, every visit starts with listening—never rushing. We follow
                  strict multi-stage sterilisation and walk through treatment options and fees clearly
                  before you decide.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={ROUTES['book-appointment'].hash}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('book-appointment');
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-teal-300/40 whitespace-nowrap transition-colors hover:bg-teal-800"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={CONFIG.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3.5 text-sm font-semibold text-slate-900 whitespace-nowrap transition-colors hover:bg-slate-100 tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                    <span>{CONFIG.phoneDisplay}</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-100">
                  <a
                    href={CONFIG.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-teal-200 hover:text-white hover:underline"
                  >
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open in Google Maps</span>
                  </a>
                  <span aria-hidden="true" className="hidden sm:inline text-teal-200/40">|</span>
                  <span className="tabular-nums">{CONFIG.hoursSummary}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Clinic Info Strip Below Hero */}
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Clinic Address</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Block B1, Janakpuri
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Near Janakpuri East Metro</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Weekday Hours</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                  9:30 AM – 7:30 PM
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Monday through Friday</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Weekend Hours</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                  Sat 9:30–6:30 · Sun 10–2
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Sunday by appointment</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Accessibility</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Step-Free Ground Floor
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Easy access for seniors &amp; strollers</p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
              {/* Hero Copy (SVG Fallback Layout) */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-sm font-medium text-teal-800">
                  Janakpuri, New Delhi <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span> Ground-Floor Neighbourhood Clinic
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.15rem,4vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-slate-900">
                  Calm, careful dental care built around clear conversations.
                </h1>

                <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
                  At {CONFIG.businessName}, every visit starts with listening—never rushing. We follow
                  strict multi-stage sterilisation and walk through treatment options and fees clearly
                  before you decide.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href={ROUTES['book-appointment'].hash}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('book-appointment');
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-teal-800"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={CONFIG.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 whitespace-nowrap transition-colors hover:border-slate-400 hover:bg-slate-50 tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                    <span>{CONFIG.phoneDisplay}</span>
                  </a>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
                  <a
                    href={CONFIG.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-teal-800 hover:underline"
                  >
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open in Google Maps</span>
                  </a>
                  <span aria-hidden="true" className="hidden sm:inline text-slate-300">|</span>
                  <span className="tabular-nums">{CONFIG.hoursSummary}</span>
                </div>
              </div>

              {/* Hero Architectural SVG Fallback */}
              <div className="lg:col-span-6">
                <HeroClinicVisual />
              </div>
            </div>

            {/* Full-Width 4-Column Clinic Info Strip Below Hero */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <p className="text-xs font-medium text-slate-500">Clinic Address</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Block B1, Janakpuri
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Near Janakpuri East Metro</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Weekday Hours</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                  9:30 AM – 7:30 PM
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Monday through Friday</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Weekend Hours</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums">
                  Sat 9:30–6:30 · Sun 10–2
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Sunday by appointment</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500">Accessibility</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  Step-Free Ground Floor
                </p>
                <p className="mt-0.5 text-xs text-slate-600">Easy access for seniors &amp; strollers</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trust Points Section — Editorial Hairline-Divided Band */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-teal-800">Our Everyday Standards</p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Three promises that guide every visit.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Whether you visit for a six-month check-up or a specific tooth concern, our workflow
              is built to keep your appointment hygienic, calm, and transparent.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-3 md:divide-y-0 md:divide-x border-t border-b border-slate-200">
            {TRUST_POINTS.map((point) => (
              <article
                key={point.number}
                className="py-7 md:py-8 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
              >
                <div>
                  <p className="font-display text-sm font-bold text-teal-700 tabular-nums">
                    {point.number}
                  </p>
                  <h3 className="mt-3 font-display text-lg font-bold text-slate-900">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-slate-800">
                    {point.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {point.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Highlights Section — Asymmetric Bento Hierarchy */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-teal-800">Core Dental Care</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Preventive, restorative, and family treatments under one roof.
              </h2>
            </div>
            <a
              href={ROUTES.treatments.hash}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('treatments');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:text-teal-900 hover:underline whitespace-nowrap shrink-0"
            >
              <span>View all 7 treatments</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Featured Preventive Entry Card (Asymmetric 5-col Anchor) */}
            <article className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-2xl border border-teal-200 bg-teal-50/50">
              <div>
                {featuredTreatment.image && !failedTreatmentImgs[featuredTreatment.id] && (
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-teal-200/80 bg-white">
                    <img
                      src={featuredTreatment.image.src}
                      alt={featuredTreatment.image.alt}
                      width={featuredTreatment.image.width}
                      height={featuredTreatment.image.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedTreatmentImgs((prev) => ({
                          ...prev,
                          [featuredTreatment.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover block"
                    />
                  </div>
                )}

                <div className="p-7 sm:p-8 pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-700 text-white">
                      <TreatmentIcon iconKey={featuredTreatment.iconKey} className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-medium text-teal-800">
                      Start Here · {featuredTreatment.category}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-slate-900">
                    {featuredTreatment.name}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-700">
                    {featuredTreatment.description}
                  </p>
                </div>
              </div>

              <div className="p-7 sm:p-8 pt-0">
                <div className="mt-8 pt-5 border-t border-teal-200/70 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-600">
                    {featuredTreatment.visitNote}
                  </span>
                  <a
                    href={`${ROUTES['book-appointment'].hash}?treatment=${encodeURIComponent(featuredTreatment.name)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(
                        'book-appointment',
                        `treatment=${encodeURIComponent(featuredTreatment.name)}`
                      );
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-teal-800 transition-colors"
                  >
                    <span>Ask about this</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>

            {/* Secondary 2x2 Treatment Grid (7-col) */}
            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {secondaryTreatments.map((treatment) => {
                const showPhoto = Boolean(
                  treatment.image && !failedTreatmentImgs[treatment.id]
                );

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
                              setFailedTreatmentImgs((prev) => ({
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
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                            <TreatmentIcon iconKey={treatment.iconKey} className="h-5 w-5" />
                          </div>
                          <span className="text-xs font-medium text-slate-500">
                            {treatment.category}
                          </span>
                        </div>
                        <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                          {treatment.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {treatment.shortSummary}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                        <span className="text-slate-500">{treatment.visitNote}</span>
                        <a
                          href={`${ROUTES['book-appointment'].hash}?treatment=${encodeURIComponent(treatment.name)}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(
                              'book-appointment',
                              `treatment=${encodeURIComponent(treatment.name)}`
                            );
                          }}
                          className="font-semibold text-teal-700 hover:text-teal-900 hover:underline whitespace-nowrap ml-2"
                        >
                          Ask →
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-slate-500">
            Also available: Tooth-Coloured Fillings and Dentist-Supervised Teeth Whitening.{' '}
            {CONFIG.medicalDisclaimer}
          </p>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-teal-800">Common Questions</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                What to expect before you visit.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Have a question that isn’t covered here? Call our front desk or send a quick message
                on WhatsApp—we are happy to clarify timings or general consultation details.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={ROUTES['patient-stories'].hash}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('patient-stories');
                  }}
                  className="text-sm font-semibold text-teal-800 hover:underline"
                >
                  Read sample patient stories →
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-xl border border-slate-200 bg-white px-6 sm:px-8 py-2">
                <FaqAccordion items={FAQ_ITEMS} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA Band */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="rounded-2xl bg-slate-900 px-6 py-10 sm:px-12 sm:py-14 text-white flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-teal-300">
                Janakpuri, New Delhi <span aria-hidden="true" className="mx-1.5 text-slate-500">·</span> Appointments by Request
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Ready for a calm, unhurried dental check-up?
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-300">
                Choose your preferred time slot online and send your appointment request directly
                via WhatsApp, or call our front desk during clinic hours.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={ROUTES['book-appointment'].hash}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('book-appointment');
                }}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-teal-500"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={CONFIG.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-5 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-slate-700"
              >
                <MapPin className="h-4 w-4 text-teal-400" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
