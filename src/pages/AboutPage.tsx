import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CONFIG } from '../config';
import {
  CLINIC_FACILITIES,
  CLINIC_IMAGES,
  DOCTORS,
  ROUTES,
  type RouteId,
} from '../data/clinicData';
import { DoctorPortraitPlaceholder, GallerySpaceVisual } from '../components/ClinicVisuals';

interface AboutPageProps {
  onNavigate: (route: RouteId) => void;
}

const STERILISATION_STEPS = [
  {
    step: '01',
    title: 'Ultrasonic Pre-Cleaning',
    detail: 'Instruments are soaked and cleaned in an ultrasonic bath to remove microscopic residue.',
  },
  {
    step: '02',
    title: 'Sealed Individual Pouches',
    detail: 'Dried instruments are packed into dated sterilisation pouches with colour-change indicators.',
  },
  {
    step: '03',
    title: 'Class-B Autoclave Cycle',
    detail: 'Vacuum steam sterilisation cycles are logged daily in our dedicated reprocessing bay.',
  },
  {
    step: '04',
    title: 'Opened Chairside',
    detail: 'Freshly sealed pouches are opened in front of you right before your appointment begins.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [sterilisationImgFailed, setSterilisationImgFailed] = useState(false);
  const [treatmentRoomImgFailed, setTreatmentRoomImgFailed] = useState(false);

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-sm font-medium text-teal-800">
            About Us <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span> Janakpuri, New Delhi
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight text-slate-900">
            A neighbourhood clinic built on patience, hygiene, and honest communication.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {CONFIG.businessName} is designed to feel reassuring from the moment you step through
            our ground-floor entrance—whether you are bringing your child for a first check-up or
            returning after years away from the dentist.
          </p>
        </div>
      </section>

      {/* Doctor Profiles Section (Clearly Fictional) */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-teal-800">Clinical Team</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Meet the doctors (fictional demo profiles)
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              All doctor names, qualifications &amp; bios are fictional placeholders.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            {DOCTORS.map((doc) => (
              <article
                key={doc.id}
                className="grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-4">
                  <DoctorPortraitPlaceholder
                    initials={doc.initials}
                    label={doc.placeholderLabel}
                    name={doc.name}
                  />
                </div>

                <div className="lg:col-span-8">
                  <p className="text-xs font-medium text-slate-500">
                    {doc.role} <span aria-hidden="true" className="mx-1.5">·</span> {doc.experienceNote}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-slate-900">
                    {doc.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-teal-800">{doc.credentials}</p>

                  <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
                    {doc.bio}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-100 pt-5 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold text-slate-900">Clinical focus areas</p>
                      <ul className="mt-2.5 space-y-2 text-sm text-slate-600">
                        {doc.focusAreas.map((area) => (
                          <li key={area} className="flex items-start gap-2">
                            <Check className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-900">Languages spoken</p>
                      <p className="mt-2 text-sm text-slate-600">{doc.languages}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Approach & 4-Step Sterilisation Protocol */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-teal-800">Our Approach</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Conservative dentistry with zero guesswork.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-[15px] leading-relaxed text-slate-600">
              <p>
                Many people delay routine dental visits because they worry about unexpected
                discomfort, confusing jargon, or unclear bills. We structure every appointment to
                remove those uncertainties.
              </p>
              <p>
                Before picking up any instrument, we discuss what brings you in and review your
                medical history. When we spot an issue, we show you what we see using chairside
                digital images, explain sensible preventive or restorative options, and outline
                estimated fees so you stay completely in control of your care.
              </p>
            </div>
          </div>

          {/* 4-Step Sterilisation Workflow */}
          <div className="mt-14 pt-12 border-t border-slate-200">
            <p className="text-sm font-medium text-teal-800">Hygiene Protocol</p>
            <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-900">
              Four-stage instrument sterilisation
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-5">
                <figure className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                  {!sterilisationImgFailed ? (
                    <img
                      src={CLINIC_IMAGES.sterilisation.src}
                      alt={CLINIC_IMAGES.sterilisation.alt}
                      width={CLINIC_IMAGES.sterilisation.width}
                      height={CLINIC_IMAGES.sterilisation.height}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setSterilisationImgFailed(true)}
                      className="h-full w-full min-h-[240px] object-cover block"
                    />
                  ) : (
                    <GallerySpaceVisual
                      motif="sterilisation"
                      altText={CLINIC_IMAGES.sterilisation.alt}
                    />
                  )}
                </figure>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {STERILISATION_STEPS.map((item) => (
                  <div key={item.step} className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="font-display text-xs font-bold text-teal-700 tabular-nums">
                      Step {item.step}
                    </p>
                    <h4 className="mt-2 font-display text-base font-bold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-5 text-xs text-slate-500">{CONFIG.medicalDisclaimer}</p>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-teal-800">Clinic Facilities</p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Thoughtfully arranged for cleanliness and comfort.
              </h2>
            </div>
            <a
              href={ROUTES.gallery.hash}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('gallery');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-800 hover:underline whitespace-nowrap shrink-0"
            >
              <span>Preview clinic gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5">
              <figure className="h-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                {!treatmentRoomImgFailed ? (
                  <img
                    src={CLINIC_IMAGES.treatmentRoom.src}
                    alt={CLINIC_IMAGES.treatmentRoom.alt}
                    width={CLINIC_IMAGES.treatmentRoom.width}
                    height={CLINIC_IMAGES.treatmentRoom.height}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setTreatmentRoomImgFailed(true)}
                    className="h-full w-full min-h-[240px] object-cover block"
                  />
                ) : (
                  <GallerySpaceVisual
                    motif="operatory"
                    altText={CLINIC_IMAGES.treatmentRoom.alt}
                  />
                )}
              </figure>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {CLINIC_FACILITIES.map((facility, idx) => (
                <div
                  key={facility.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-6"
                >
                  <p className="font-display text-xs font-bold text-teal-700 tabular-nums">
                    0{idx + 1}.
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-900">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {facility.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-teal-50/60 p-6">
            <div>
              <p className="font-display text-base font-bold text-slate-900">
                Would you like to schedule an introductory check-up?
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Request a morning, afternoon, or weekend slot via WhatsApp in under a minute.
              </p>
            </div>
            <a
              href={ROUTES['book-appointment'].hash}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('book-appointment');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-teal-800 transition-colors"
            >
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
