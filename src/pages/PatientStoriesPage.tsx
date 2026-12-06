import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CONFIG } from '../config';
import { PATIENT_STORIES, ROUTES, type RouteId } from '../data/clinicData';

interface PatientStoriesPageProps {
  onNavigate: (route: RouteId) => void;
}

export function PatientStoriesPage({ onNavigate }: PatientStoriesPageProps) {
  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-sm font-medium text-teal-800">
            Patient Stories <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span> Fictional Sample Reviews
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight text-slate-900">
            How a calm clinic experience feels in practice.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Below are four clearly labelled fictional sample reviews illustrating the experience
            this concept clinic is designed around: gentle pacing, visible hygiene, and clear fee
            conversations before treatment.
          </p>
        </div>
      </section>

      {/* 4 Fictional Sample Reviews */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="mb-8 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 text-xs sm:text-sm text-slate-600">
            <strong className="font-semibold text-slate-900">Demo notice:</strong> All four
            patient stories on this page are fictional sample entries created for demonstration
            purposes. Replace them with verified patient feedback upon launch. Individual clinical
            experiences vary.
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PATIENT_STORIES.map((story) => (
              <article
                key={story.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
              >
                <div>
                  <p className="text-xs font-medium text-teal-800">
                    {story.dateLabel} <span aria-hidden="true" className="mx-1.5 text-slate-300">·</span> {story.visitType}
                  </p>

                  <blockquote className="mt-4 text-[15px] sm:text-base leading-relaxed text-slate-800">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                </div>

                <footer className="mt-6 border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">
                      {story.patientName}{' '}
                      <span className="font-normal text-slate-500">(Fictional)</span>
                    </p>
                    <p className="text-xs text-slate-500">{story.neighbourhood}</p>
                  </div>
                  <p className="text-xs font-medium text-slate-600">{story.highlight}</p>
                </footer>
              </article>
            ))}
          </div>

          {/* CTA & General Information Disclaimer */}
          <div className="mt-14 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display text-xl font-bold text-slate-900">
                Planning a routine check-up in Janakpuri?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Tell us your preferred time of day and we will coordinate an appointment slot via
                WhatsApp or phone.
              </p>
            </div>
            <a
              href={ROUTES['book-appointment'].hash}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('book-appointment');
              }}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-teal-800 transition-colors shrink-0"
            >
              <span>Book Appointment</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-6 text-xs leading-relaxed text-slate-500">
            {CONFIG.medicalDisclaimer}
          </p>
        </div>
      </section>
    </div>
  );
}
