import React, { useEffect, useState } from 'react';
import { CONFIG } from '../config';
import { CLINIC_IMAGES, type TreatmentItem } from '../data/clinicData';

export type SpaceMotif =
  | 'reception'
  | 'operatory'
  | 'sterilisation'
  | 'imaging'
  | 'kids'
  | 'exterior';

function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.trim())}`;
}

function getSpaceSvgMarkup(motif: SpaceMotif): string {
  const scenes: Record<SpaceMotif, { bgStart: string; bgEnd: string; body: string }> = {
    reception: {
      bgStart: '#F0FDFA',
      bgEnd: '#F1F5F9',
      body: `
        <rect x="44" y="42" width="312" height="196" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
        <rect x="66" y="138" width="146" height="62" rx="8" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.75"/>
        <rect x="92" y="114" width="66" height="24" rx="4" fill="#0F172A"/>
        <rect x="234" y="152" width="96" height="48" rx="8" fill="#F8FAFC" stroke="#64748B" stroke-width="1.5"/>
        <rect x="244" y="138" width="76" height="16" rx="5" fill="#FFFFFF" stroke="#64748B" stroke-width="1.5"/>
        <circle cx="122" cy="82" r="18" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.75"/>
        <line x1="158" y1="74" x2="262" y2="74" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="158" y1="88" x2="228" y2="88" stroke="#CBD5E1" stroke-width="2.5" stroke-linecap="round"/>
      `,
    },
    operatory: {
      bgStart: '#F8FAFC',
      bgEnd: '#F0FDFA',
      body: `
        <rect x="44" y="42" width="312" height="196" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
        <path d="M226 42V78L198 98" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M180 96H216C216 106 208 113 198 113C188 113 180 106 180 96Z" fill="#0F766E"/>
        <path d="M186 120L176 142M198 122V146M210 120L220 142" stroke="#5EEAD4" stroke-width="1.5" stroke-linecap="round"/>
        <rect x="142" y="196" width="118" height="16" rx="8" fill="#0F172A"/>
        <path d="M156 196L172 164H244C252 164 258 170 258 178V196H156Z" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.8"/>
        <path d="M240 164L284 124C289 119 297 120 301 125C305 130 304 138 299 143L254 184" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.8"/>
        <rect x="68" y="144" width="54" height="68" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5"/>
        <line x1="68" y1="166" x2="122" y2="166" stroke="#CBD5E1" stroke-width="1.5"/>
        <line x1="68" y1="188" x2="122" y2="188" stroke="#CBD5E1" stroke-width="1.5"/>
      `,
    },
    sterilisation: {
      bgStart: '#F1F5F9',
      bgEnd: '#F0FDFA',
      body: `
        <rect x="44" y="42" width="312" height="196" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
        <rect x="70" y="90" width="128" height="104" rx="10" fill="#F8FAFC" stroke="#0F172A" stroke-width="1.8"/>
        <circle cx="122" cy="142" r="30" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.8"/>
        <circle cx="122" cy="142" r="13" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.5"/>
        <rect x="166" y="112" width="18" height="32" rx="4" fill="#0F766E"/>
        <rect x="220" y="98" width="112" height="36" rx="6" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
        <line x1="234" y1="116" x2="318" y2="116" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4 4"/>
        <rect x="220" y="150" width="112" height="36" rx="6" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
        <line x1="234" y1="168" x2="318" y2="168" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="4 4"/>
      `,
    },
    imaging: {
      bgStart: '#F0FDFA',
      bgEnd: '#F8FAFC',
      body: `
        <rect x="44" y="42" width="312" height="196" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
        <rect x="76" y="68" width="174" height="114" rx="10" fill="#0F172A"/>
        <rect x="88" y="80" width="150" height="90" rx="6" fill="#1E293B"/>
        <path d="M118 144C124 118 140 104 163 104C186 104 202 118 208 144" stroke="#5EEAD4" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="140" y="118" width="12" height="20" rx="4" fill="#99F6E4" fill-opacity="0.65"/>
        <rect x="157" y="115" width="12" height="23" rx="4" fill="#99F6E4" fill-opacity="0.85"/>
        <rect x="174" y="118" width="12" height="20" rx="4" fill="#99F6E4" fill-opacity="0.65"/>
        <rect x="148" y="182" width="30" height="20" fill="#64748B"/>
        <rect x="122" y="200" width="82" height="8" rx="4" fill="#0F172A"/>
        <rect x="270" y="88" width="66" height="108" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.5"/>
        <line x1="284" y1="112" x2="322" y2="112" stroke="#0F766E" stroke-width="2" stroke-linecap="round"/>
        <line x1="284" y1="130" x2="314" y2="130" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
        <line x1="284" y1="148" x2="320" y2="148" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"/>
      `,
    },
    kids: {
      bgStart: '#F0FDFA',
      bgEnd: '#F0F9FF',
      body: `
        <rect x="44" y="42" width="312" height="196" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
        <rect x="72" y="146" width="114" height="54" rx="10" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.6"/>
        <rect x="88" y="126" width="30" height="20" rx="4" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.4"/>
        <rect x="128" y="118" width="26" height="28" rx="4" fill="#0F766E" fill-opacity="0.16" stroke="#0F766E" stroke-width="1.4"/>
        <circle cx="268" cy="120" r="42" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.8"/>
        <path d="M250 126C256 136 280 136 286 126" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="254" cy="110" r="3" fill="#0F172A"/>
        <circle cx="282" cy="110" r="3" fill="#0F172A"/>
        <rect x="228" y="182" width="80" height="14" rx="7" fill="#E2E8F0"/>
      `,
    },
    exterior: {
      bgStart: '#F1F5F9',
      bgEnd: '#F0FDFA',
      body: `
        <rect x="44" y="42" width="312" height="196" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
        <rect x="68" y="66" width="264" height="36" rx="6" fill="#0F766E"/>
        <line x1="122" y1="84" x2="278" y2="84" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        <rect x="84" y="120" width="96" height="92" rx="6" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.6"/>
        <rect x="198" y="120" width="118" height="92" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>
        <line x1="257" y1="120" x2="257" y2="212" stroke="#CBD5E1" stroke-width="1.5"/>
        <circle cx="166" cy="168" r="3.5" fill="#0F172A"/>
        <line x1="56" y1="212" x2="344" y2="212" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round"/>
      `,
    },
  };

  const scene = scenes[motif];
  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 280" width="400" height="280" fill="none">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="400" y2="280" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="${scene.bgStart}"/>
          <stop offset="100%" stop-color="${scene.bgEnd}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill="url(#bg)"/>
      ${scene.body}
    </svg>
  `;
}

function getDoctorPortraitSvgDataUri(initials: string): string {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 360" width="300" height="360" fill="none">
      <defs>
        <linearGradient id="docBg" x1="0" y1="0" x2="300" y2="360" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#F0FDFA"/>
          <stop offset="55%" stop-color="#F8FAFC"/>
          <stop offset="100%" stop-color="#E2E8F0"/>
        </linearGradient>
      </defs>
      <rect width="300" height="360" fill="url(#docBg)"/>
      <circle cx="150" cy="165" r="96" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <circle cx="150" cy="165" r="80" fill="#F0FDFA" stroke="#99F6E4" stroke-width="1.5" stroke-dasharray="4 4"/>
      <circle cx="150" cy="140" r="28" fill="#0F766E" fill-opacity="0.12" stroke="#0F766E" stroke-width="1.8"/>
      <path d="M104 214C111 189 128 176 150 176C172 176 189 189 196 214" stroke="#0F766E" stroke-width="1.8" stroke-linecap="round" fill="#0F766E" fill-opacity="0.08"/>
      <text x="150" y="148" text-anchor="middle" fill="#0F172A" font-size="22" font-weight="700" font-family="Manrope, Arial, sans-serif">${initials}</text>
      <text x="150" y="294" text-anchor="middle" fill="#64748B" font-size="11" font-family="Inter, Arial, sans-serif">Abstract Doctor Placeholder · No Stock Photo</text>
    </svg>
  `;
  return svgToDataUri(svg);
}

export function ClinicLogoMark({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#0F766E" />
      <path
        d="M10.5 11.5C10.5 9.6 12.1 8.2 14.1 8.5C15.1 8.65 15.6 9.1 16 9.1C16.4 9.1 16.9 8.65 17.9 8.5C19.9 8.2 21.5 9.6 21.5 11.5C21.5 13.7 20.6 15.2 20.1 18.2C19.7 20.6 19.2 23 18.1 23C17.2 23 16.8 20.4 16 20.4C15.2 20.4 14.8 23 13.9 23C12.8 23 12.3 20.6 11.9 18.2C11.4 15.2 10.5 13.7 10.5 11.5Z"
        stroke="white"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.3 13.2C14.1 14.3 15.1 14.8 16 14.8C16.9 14.8 17.9 14.3 18.7 13.2"
        stroke="#99F6E4"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroClinicVisual() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <figure className="relative h-full w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-teal-50/90 via-white to-slate-100 flex flex-col justify-between min-h-[340px] lg:min-h-[460px]">
      {!imageFailed ? (
        <img
          src={CLINIC_IMAGES.hero.src}
          alt={CLINIC_IMAGES.hero.alt}
          width={CLINIC_IMAGES.hero.width}
          height={CLINIC_IMAGES.hero.height}
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="h-full w-full flex-1 object-cover block"
        />
      ) : (
        <>
          <div
            role="img"
            aria-label="Clean architectural placeholder illustrating Bright Smile Dental Clinic treatment suite in Janakpuri"
            className="relative flex-1 flex items-center justify-center p-6 sm:p-10"
          >
        {/* Subtle architectural dot pattern */}
        <svg
          className="absolute inset-0 h-full w-full opacity-35"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <pattern id="clinic-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#94A3B8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#clinic-grid)" />
        </svg>

        {/* Minimalist dental suite architectural graphic */}
        <svg
          viewBox="0 0 420 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10 w-full max-w-[390px] h-auto"
          aria-hidden="true"
        >
          {/* Daylight architectural window */}
          <rect x="40" y="22" width="154" height="172" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="117" y1="22" x2="117" y2="194" stroke="#E2E8F0" strokeWidth="1.5" />
          <line x1="40" y1="108" x2="194" y2="108" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="52" y="34" width="53" height="62" rx="4" fill="#F0FDFA" />
          <rect x="129" y="34" width="53" height="62" rx="4" fill="#F0FDFA" />

          {/* Overhead clinical light arm */}
          <path d="M276 20V64L246 86" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="276" cy="20" r="4" fill="#0F172A" />
          <path d="M228 84H266C266 94 257.5 101 247 101C236.5 101 228 94 228 84Z" fill="#0F766E" />
          <path d="M234 108L222 134M247 110V138M260 108L272 134" stroke="#5EEAD4" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />

          {/* Ergonomic dental chair silhouette */}
          <rect x="180" y="198" width="118" height="16" rx="8" fill="#0F172A" />
          <path
            d="M196 198L212 166H280C289 166 296 173 296 182V198H196Z"
            fill="#FFFFFF"
            stroke="#0F766E"
            strokeWidth="2"
          />
          <path
            d="M276 166L318 124C323 119 331 119 336 124C341 129 341 137 336 142L294 184"
            fill="#CCFBF1"
            stroke="#0F766E"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="318" y="106" width="28" height="14" rx="7" transform="rotate(-40 318 106)" fill="#0F766E" />

          {/* Sterile instrument tray side table */}
          <line x1="142" y1="214" x2="142" y2="152" stroke="#64748B" strokeWidth="2" />
          <rect x="122" y="212" width="40" height="6" rx="3" fill="#64748B" />
          <rect x="108" y="146" width="68" height="10" rx="5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="118" y="138" width="20" height="8" rx="2" fill="#99F6E4" stroke="#0F766E" strokeWidth="1.2" />
          <rect x="144" y="140" width="22" height="6" rx="2" fill="#E2E8F0" />

          {/* Floor line */}
          <line x1="28" y1="226" x2="392" y2="226" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />

          {/* Calm botanical accent */}
          <rect x="64" y="190" width="28" height="36" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <path d="M78 190V162M78 176C70 172 66 164 68 156C74 158 78 166 78 176ZM78 170C86 166 90 158 88 150C82 152 78 160 78 170Z" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="#CCFBF1" />
        </svg>
      </div>

          {/* Clearly labelled replaceable photo caption bar */}
          <figcaption className="border-t border-slate-200 bg-white/95 px-5 py-3.5 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-slate-800">Clinic Hero Photo Placeholder</span>
            <span>Replace with sunlit reception or suite photo · 4:3</span>
          </figcaption>
        </>
      )}
    </figure>
  );
}

export function DoctorPortraitPlaceholder({
  initials,
  label,
  name,
}: {
  initials: string;
  label: string;
  name: string;
}) {
  const src = getDoctorPortraitSvgDataUri(initials);

  return (
    <figure className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
      <img
        src={src}
        alt={`Abstract portrait placeholder for ${name}`}
        loading="lazy"
        decoding="async"
        width={300}
        height={360}
        referrerPolicy="no-referrer"
        className="w-full h-auto aspect-[4/3] sm:aspect-[5/6] object-cover block"
      />
      <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600 text-center">
        {label}
      </figcaption>
    </figure>
  );
}

export function GallerySpaceVisual({
  motif,
  altText,
  imageUrl,
  width,
  height,
}: {
  motif: SpaceMotif;
  altText: string;
  imageUrl?: string;
  width?: number;
  height?: number;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [imageUrl]);

  const fallbackDataUri = svgToDataUri(getSpaceSvgMarkup(motif));
  const useRealImage = Boolean(imageUrl && !failed);
  const resolvedSrc = useRealImage && imageUrl ? imageUrl : fallbackDataUri;

  return (
    <div className="relative w-full aspect-[4/3] bg-slate-50 overflow-hidden">
      <img
        src={resolvedSrc}
        alt={altText}
        loading="lazy"
        decoding="async"
        width={useRealImage && width ? width : 400}
        height={useRealImage && height ? height : 280}
        referrerPolicy="no-referrer"
        onError={() => {
          if (useRealImage) setFailed(true);
        }}
        className="h-full w-full object-cover block transition-transform duration-200 group-hover:scale-[1.02]"
      />
    </div>
  );
}

export function TreatmentIcon({
  iconKey,
  className = 'w-6 h-6',
}: {
  iconKey: TreatmentItem['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'checkup':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M16 16L20 20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <path d="M8.5 11.2L10.2 12.9L13.8 9.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'cleaning':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3V7M12 17V21M3 12H7M17 12H21" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case 'filling':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M7 8.5C7 6.5 8.6 5 10.5 5.4C11.3 5.6 11.7 6 12 6C12.3 6 12.7 5.6 13.5 5.4C15.4 5 17 6.5 17 8.5C17 10.8 16.1 12.5 15.6 15.5C15.2 17.8 14.7 19.5 13.8 19.5C13 19.5 12.7 17.3 12 17.3C11.3 17.3 11 19.5 10.2 19.5C9.3 19.5 8.8 17.8 8.4 15.5C7.9 12.5 7 10.8 7 8.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M9.5 9.5H14.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'rootcanal':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3L19 6.2V11.8C19 16.1 16 19.6 12 21C8 19.6 5 16.1 5 11.8V6.2L12 3Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M12 8V15M9.5 11.5H14.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case 'aligners':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3.5" y="8" width="17" height="8" rx="4" stroke="currentColor" strokeWidth="1.75" />
          <line x1="9" y1="8.5" x2="9" y2="15.5" stroke="currentColor" strokeWidth="1.5" />
          <line x1="15" y1="8.5" x2="15" y2="15.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'whitening':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 4L13.8 9.2L19 11L13.8 12.8L12 18L10.2 12.8L5 11L10.2 9.2L12 4Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
      );
    case 'kids':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8.8 14C9.6 15.4 10.7 16 12 16C13.3 16 14.4 15.4 15.2 14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          <circle cx="9.2" cy="10.2" r="1" fill="currentColor" />
          <circle cx="14.8" cy="10.2" r="1" fill="currentColor" />
        </svg>
      );
  }
}

export function JanakpuriMapPreview() {
  return (
    <a
      href={CONFIG.mapsLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${CONFIG.businessName} in Google Maps`}
      className="group block overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition-colors hover:border-teal-600 focus-visible:outline-2 focus-visible:outline-teal-700"
    >
      <div className="relative aspect-[16/10] w-full bg-gradient-to-br from-slate-100 via-teal-50/40 to-slate-100 p-4 flex items-center justify-center">
        <svg
          viewBox="0 0 400 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          aria-hidden="true"
        >
          {/* Abstract street grid for Janakpuri Block B1 */}
          <path d="M20 72H380M20 148H380" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
          <path d="M112 18V202M264 18V202" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
          <path d="M188 72V202" stroke="#E2E8F0" strokeWidth="5" />
          <path d="M20 72H380" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 6" />

          {/* Neighbourhood park */}
          <rect x="280" y="88" width="84" height="44" rx="8" fill="#CCFBF1" stroke="#99F6E4" strokeWidth="1.5" />
          <text x="322" y="114" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
            District Park
          </text>

          {/* Metro indicator */}
          <rect x="34" y="42" width="128" height="22" rx="4" fill="#0F172A" />
          <text x="98" y="56" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Janakpuri East Metro
          </text>

          {/* Clinic Pin */}
          <circle cx="188" cy="112" r="24" fill="#0F766E" fillOpacity="0.14" />
          <path
            d="M188 88C178.6 88 171 95.6 171 105C171 117.5 188 134 188 134C188 134 205 117.5 205 105C205 95.6 197.4 88 188 88Z"
            fill="#0F766E"
          />
          <circle cx="188" cy="105" r="5.5" fill="#FFFFFF" />

          {/* Clinic label */}
          <rect x="116" y="142" width="144" height="24" rx="4" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.2" />
          <text x="188" y="157" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="600" fontFamily="Manrope, sans-serif">
            Bright Smile · Block B1
          </text>
        </svg>
      </div>
      <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-3 text-sm">
        <span className="font-medium text-slate-800">Block B1, Janakpuri, New Delhi</span>
        <span className="font-medium text-teal-700 group-hover:underline">Open in Google Maps →</span>
      </div>
    </a>
  );
}
