import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Clock, Copy, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONFIG, buildWhatsAppUrl } from '../config';
import { TREATMENTS } from '../data/clinicData';
import { JanakpuriMapPreview } from '../components/ClinicVisuals';

interface BookAppointmentPageProps {
  initialTreatment?: string;
}

interface FormState {
  name: string;
  phone: string;
  treatment: string;
  preferredTime: string;
  note: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  treatment?: string;
  preferredTime?: string;
}

const TREATMENT_OPTIONS = [
  'General Consultation / Not Sure',
  ...TREATMENTS.map((t) => t.name),
];

const TIME_SLOTS = [
  'Morning (9:30 AM – 12:30 PM)',
  'Afternoon (12:30 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:30 PM)',
  'Sunday Morning (10:00 AM – 2:00 PM)',
];

export function BookAppointmentPage({ initialTreatment }: BookAppointmentPageProps) {
  const matchedTreatment =
    initialTreatment && TREATMENT_OPTIONS.includes(initialTreatment)
      ? initialTreatment
      : TREATMENT_OPTIONS[0];

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    treatment: matchedTreatment,
    preferredTime: TIME_SLOTS[0],
    note: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [copied, setCopied] = useState(false);
  const [submittedState, setSubmittedState] = useState<{
    whatsappUrl: string;
    messageText: string;
    summary: FormState;
  } | null>(null);

  useEffect(() => {
    if (initialTreatment && TREATMENT_OPTIONS.includes(initialTreatment)) {
      setForm((prev) => ({ ...prev, treatment: initialTreatment }));
    }
  }, [initialTreatment]);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = values.name.trim();
    const digitsOnly = values.phone.replace(/\D/g, '');

    if (!trimmedName || trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone =
        'Please enter a valid 10-digit phone number (with optional +91 country code).';
    }

    if (!values.treatment) {
      nextErrors.treatment = 'Please choose a treatment or general consultation.';
    }

    if (!values.preferredTime) {
      nextErrors.preferredTime = 'Please select your preferred time window.';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field as keyof FormErrors];
        return updated;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const lines = [
      `Hello ${CONFIG.businessName},`,
      `I would like to request an appointment:`,
      ``,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Treatment: ${form.treatment}`,
      `Preferred Time: ${form.preferredTime}`,
    ];

    if (form.note.trim()) {
      lines.push(`Note: ${form.note.trim()}`);
    }

    const messageText = lines.join('\n');
    const whatsappUrl = buildWhatsAppUrl(messageText);

    // Open WhatsApp via a clean external link click without calling window.open
    try {
      const anchor = document.createElement('a');
      anchor.href = whatsappUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.click();
    } catch {
      // Fallback button is prominently shown in the success state below
    }

    setCopied(false);
    setSubmittedState({
      whatsappUrl,
      messageText,
      summary: {
        ...form,
        name: form.name.trim(),
        phone: form.phone.trim(),
        note: form.note.trim(),
      },
    });
  };

  const handleCopyMessage = async () => {
    if (!submittedState) return;
    try {
      await navigator.clipboard.writeText(submittedState.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedState(null);
    setCopied(false);
    setForm({
      name: '',
      phone: '',
      treatment: TREATMENT_OPTIONS[0],
      preferredTime: TIME_SLOTS[0],
      note: '',
    });
    setErrors({});
  };

  return (
    <div className="page-enter">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-sm font-medium text-teal-800">
            Book Appointment <span aria-hidden="true" className="mx-1.5 text-slate-400">·</span> WhatsApp or Phone
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight tracking-tight text-slate-900">
            Request your preferred clinic visit time.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Complete the quick form below to open WhatsApp with your details prefilled. Our front
            desk will reply with the closest available slot.
          </p>
        </div>
      </section>

      {/* Main Split: Form + Clinic Hours & Map */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Form / Success Column */}
            <div className="lg:col-span-7">
              {submittedState ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-teal-200 bg-teal-50/50 p-6 sm:p-8"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="h-6 w-6 text-teal-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="font-display text-xl font-bold text-slate-900">
                        Your WhatsApp appointment request is ready
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        We prepared your details for WhatsApp. If WhatsApp did not open
                        automatically, tap the button below to send your prefilled message directly.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-5 py-2 text-sm">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Name</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedState.summary.name}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Phone</dt>
                      <dd className="font-medium text-slate-900 tabular-nums text-right">
                        {submittedState.summary.phone}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Treatment</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedState.summary.treatment}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-slate-500">Preferred Time</dt>
                      <dd className="font-medium text-slate-900 text-right">
                        {submittedState.summary.preferredTime}
                      </dd>
                    </div>
                    {submittedState.summary.note && (
                      <div className="py-3 flex justify-between gap-4">
                        <dt className="text-slate-500">Note</dt>
                        <dd className="font-medium text-slate-900 text-right">
                          {submittedState.summary.note}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={submittedState.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-700 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-teal-800 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Open WhatsApp with Details</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-50 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                          <span>Message copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 whitespace-nowrap hover:bg-slate-50 transition-colors"
                    >
                      Submit another request
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
                >
                  <div>
                    <h2 className="font-display text-xl font-bold text-slate-900">
                      Appointment Details
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      No account needed. Submitting opens WhatsApp with this form prefilled.
                    </p>
                  </div>

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Full Name <span className="text-teal-700">*</span>
                    </label>
                    <input
                      id="patient-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'patient-name-error' : undefined}
                      placeholder="e.g., Ritu Sharma"
                      className={`mt-2 block w-full rounded-lg border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors ${
                        errors.name
                          ? 'border-red-600 bg-red-50/40'
                          : 'border-slate-300 bg-white hover:border-slate-400 focus:border-teal-700'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="patient-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Phone Number <span className="text-teal-700">*</span>
                    </label>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={form.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'patient-phone-error' : 'patient-phone-hint'}
                      placeholder="e.g., 98100 00000"
                      className={`mt-2 block w-full rounded-lg border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 tabular-nums transition-colors ${
                        errors.phone
                          ? 'border-red-600 bg-red-50/40'
                          : 'border-slate-300 bg-white hover:border-slate-400 focus:border-teal-700'
                      }`}
                    />
                    {errors.phone ? (
                      <p
                        id="patient-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.phone}
                      </p>
                    ) : (
                      <p id="patient-phone-hint" className="mt-1.5 text-xs text-slate-500">
                        Enter a 10-digit mobile number so our desk can confirm your slot.
                      </p>
                    )}
                  </div>

                  {/* Treatment */}
                  <div>
                    <label
                      htmlFor="treatment-select"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Treatment of Interest <span className="text-teal-700">*</span>
                    </label>
                    <select
                      id="treatment-select"
                      name="treatment"
                      required
                      value={form.treatment}
                      onChange={(e) => handleFieldChange('treatment', e.target.value)}
                      aria-invalid={Boolean(errors.treatment)}
                      className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 hover:border-slate-400 focus:border-teal-700"
                    >
                      {TREATMENT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Time */}
                  <fieldset>
                    <legend className="block text-sm font-semibold text-slate-900">
                      Preferred Time Window <span className="text-teal-700">*</span>
                    </legend>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {TIME_SLOTS.map((slot) => {
                        const isChecked = form.preferredTime === slot;
                        return (
                          <label
                            key={slot}
                            className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3.5 py-3 text-sm transition-colors ${
                              isChecked
                                ? 'border-teal-700 bg-teal-50/70 text-slate-900 font-medium'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name="preferredTime"
                              value={slot}
                              checked={isChecked}
                              onChange={(e) =>
                                handleFieldChange('preferredTime', e.target.value)
                              }
                              className="h-4 w-4 accent-teal-700"
                            />
                            <span className="tabular-nums">{slot}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Optional Note */}
                  <div>
                    <label
                      htmlFor="patient-note"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Optional Note{' '}
                      <span className="font-normal text-slate-500">(preferred day or question)</span>
                    </label>
                    <textarea
                      id="patient-note"
                      name="note"
                      rows={3}
                      value={form.note}
                      onChange={(e) => handleFieldChange('note', e.target.value)}
                      placeholder="e.g., Looking for a Saturday morning slot for a routine check-up."
                      className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 hover:border-slate-400 focus:border-teal-700"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-teal-800"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Continue to WhatsApp</span>
                    </button>
                  </div>
                </form>
              )}

              <p className="mt-5 text-xs leading-relaxed text-slate-500">
                {CONFIG.medicalDisclaimer} Please avoid sharing sensitive personal medical documents
                over messaging apps.
              </p>
            </div>

            {/* Clinic Hours, Call & Map Column */}
            <aside className="lg:col-span-5 space-y-6">
              {/* Opening Hours */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="flex items-center gap-2.5 text-slate-900">
                  <Clock className="h-5 w-5 text-teal-700 shrink-0" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold">Opening Hours</h2>
                </div>
                <dl className="mt-4 divide-y divide-slate-200 text-sm">
                  {CONFIG.openingHours.map((row) => (
                    <div key={row.days} className="py-3 flex items-baseline justify-between gap-4">
                      <div>
                        <dt className="font-medium text-slate-800">{row.days}</dt>
                        {row.note && <p className="text-xs text-slate-500">{row.note}</p>}
                      </div>
                      <dd className="font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                        {row.hours}
                      </dd>
                    </div>
                  ))}
                </dl>

                {/* Direct Call & Maps Buttons */}
                <div className="mt-5 pt-5 border-t border-slate-200 flex flex-wrap gap-3">
                  <a
                    href={CONFIG.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-slate-800 transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Call Clinic</span>
                  </a>
                  <a
                    href={CONFIG.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 whitespace-nowrap hover:bg-slate-100 transition-colors"
                  >
                    <MapPin className="h-4 w-4 text-teal-700 shrink-0" aria-hidden="true" />
                    <span>Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Address & Map Schematic */}
              <div className="space-y-3">
                <address className="not-italic text-sm leading-relaxed text-slate-600 px-1">
                  <span className="block font-semibold text-slate-900">{CONFIG.businessName}</span>
                  <span>{CONFIG.address}</span>
                  <span className="block text-xs text-slate-500 mt-0.5">{CONFIG.landmark}</span>
                </address>
                <JanakpuriMapPreview />
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
