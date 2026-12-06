import React, { useEffect, useState } from 'react';
import { MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { CONFIG, buildWhatsAppUrl } from '../config';
import { ROUTES, type RouteId } from '../data/clinicData';
import { ClinicLogoMark } from './ClinicVisuals';

interface LayoutProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  children: React.ReactNode;
}

const DESKTOP_NAV_ROUTES: RouteId[] = [
  'home',
  'about',
  'treatments',
  'gallery',
  'patient-stories',
];

const ALL_ROUTES: RouteId[] = [
  'home',
  'about',
  'treatments',
  'gallery',
  'patient-stories',
  'book-appointment',
];

export function Layout({ activeRoute, onNavigate, children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile drawer when route changes or Escape is pressed
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeRoute]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const floatingWhatsAppHref = buildWhatsAppUrl(
    `Hello ${CONFIG.businessName}, I would like to enquire about an appointment.`
  );

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, route: RouteId) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Skip to main content link for keyboard & screen-reader users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-teal-700 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Sticky 3-Zone Top Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href={ROUTES.home.hash}
            onClick={(e) => handleNavClick(e, 'home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-slate-900 hover:text-teal-700 transition-colors"
          >
            <ClinicLogoMark className="w-7 h-7 shrink-0" />
            <span className="font-display text-base sm:text-lg font-bold tracking-tight">
              <span className="sm:hidden">{CONFIG.shortName}</span>
              <span className="hidden sm:inline">{CONFIG.businessName}</span>
            </span>
          </a>

          {/* Zone 2: Desktop Primary Nav (5 concise single-line links) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {DESKTOP_NAV_ROUTES.map((routeId) => {
              const route = ROUTES[routeId];
              const isActive = activeRoute === routeId;
              return (
                <a
                  key={routeId}
                  href={route.hash}
                  onClick={(e) => handleNavClick(e, routeId)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors border-b-2 ${
                    isActive
                      ? 'border-teal-700 text-teal-800'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {route.navLabel}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA on Desktop / Call Now + Menu Toggle on Mobile */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* Desktop single primary action */}
            <a
              href={ROUTES['book-appointment'].hash}
              onClick={(e) => handleNavClick(e, 'book-appointment')}
              className="hidden lg:inline-flex items-center justify-center rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-teal-800"
            >
              Book Appointment
            </a>

            {/* Mobile header "Call now" button (explicitly requested in EXTRAS) */}
            <a
              href={CONFIG.phoneHref}
              className="inline-flex lg:hidden items-center justify-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-teal-800"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Call now</span>
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 min-h-[40px] min-w-[40px] text-slate-700 hover:bg-slate-50 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {ALL_ROUTES.map((routeId) => {
                const route = ROUTES[routeId];
                const isActive = activeRoute === routeId;
                return (
                  <a
                    key={routeId}
                    href={route.hash}
                    onClick={(e) => handleNavClick(e, routeId)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-lg px-3.5 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-teal-50 text-teal-800'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {route.navLabel}
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-2.5 text-sm">
              <p className="text-xs text-slate-500">{CONFIG.hoursSummary}</p>
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={CONFIG.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2.5 font-medium text-slate-700 hover:bg-slate-50"
                >
                  <MapPin className="h-4 w-4 text-teal-700" aria-hidden="true" />
                  <span>Google Maps</span>
                </a>
                <a
                  href={floatingWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3 py-2.5 font-medium text-teal-800 hover:bg-teal-100"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Quiet Navy Footer */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Column 1: Clinic Identity */}
            <div>
              <div className="flex items-center gap-2.5 text-white">
                <ClinicLogoMark className="w-7 h-7 shrink-0" />
                <span className="font-display text-base font-bold tracking-tight">
                  {CONFIG.businessName}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Calm, preventive, and family dental care in {CONFIG.locationShort}. Clear
                treatment conversations and thoughtful hygiene protocols at every visit.
              </p>
            </div>

            {/* Column 2: Pages */}
            <div>
              <h2 className="font-display text-sm font-semibold text-white">Explore</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {ALL_ROUTES.map((routeId) => (
                  <li key={routeId}>
                    <a
                      href={ROUTES[routeId].hash}
                      onClick={(e) => handleNavClick(e, routeId)}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {ROUTES[routeId].navLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Visit & Hours */}
            <div>
              <h2 className="font-display text-sm font-semibold text-white">Visit the Clinic</h2>
              <address className="mt-4 not-italic text-sm leading-relaxed text-slate-300 space-y-2">
                <p>{CONFIG.address}</p>
                <p className="text-slate-400">{CONFIG.landmark}</p>
              </address>
              <div className="mt-4 space-y-1.5 text-xs text-slate-300 tabular-nums">
                {CONFIG.openingHours.map((row) => (
                  <p key={row.days}>
                    <span className="text-slate-400">{row.days}:</span> {row.hours}
                  </p>
                ))}
              </div>
            </div>

            {/* Column 4: Direct Actions */}
            <div>
              <h2 className="font-display text-sm font-semibold text-white">Direct Contact</h2>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                <a
                  href={CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="h-4 w-4 text-teal-400 shrink-0" aria-hidden="true" />
                  <span>{CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${CONFIG.email}`}
                  className="text-slate-300 hover:text-white transition-colors break-all"
                >
                  {CONFIG.email}
                </a>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={CONFIG.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap hover:bg-slate-700 transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                    <span>Google Maps</span>
                  </a>
                  <a
                    href={floatingWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-xs font-medium text-white whitespace-nowrap hover:bg-teal-600 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimers & Required Demo Footer Note */}
          <div className="mt-12 border-t border-slate-800 pt-7 space-y-3 text-xs leading-relaxed text-slate-400">
            <p>{CONFIG.medicalDisclaimer}</p>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-slate-300">
              <p className="font-medium">{CONFIG.demoFooterNote}</p>
              <p className="text-slate-400">
                © {new Date().getFullYear()} {CONFIG.businessName} (Concept)
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (compact, AA contrast, respects mobile sticky cap) */}
      <a
        href={floatingWhatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${CONFIG.businessName} on WhatsApp`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-teal-700 px-4 py-3 text-sm font-semibold text-white shadow-lg ring-1 ring-slate-900/10 transition-transform duration-150 hover:bg-teal-800 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
}
