import React, { useCallback, useEffect, useState } from 'react';
import { CONFIG } from './config';
import { ROUTES, type RouteId } from './data/clinicData';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { TreatmentsPage } from './pages/TreatmentsPage';
import { GalleryPage } from './pages/GalleryPage';
import { PatientStoriesPage } from './pages/PatientStoriesPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { DebugErrorBoundary, DebugPanel } from './components/DebugPanel';

// Central site configuration (defined in src/config.ts)
export { CONFIG };

interface ParsedHash {
  route: RouteId;
  treatmentParam?: string;
}

function parseHashLocation(): ParsedHash {
  const rawHash = window.location.hash.replace(/^#/, '');
  const [pathPart, queryPart] = rawHash.split('?');
  const cleanedPath = (pathPart || '/').replace(/^\/+|\/+$/g, '');

  const validRoutes: RouteId[] = [
    'home',
    'about',
    'treatments',
    'gallery',
    'patient-stories',
    'book-appointment',
  ];

  const route: RouteId = validRoutes.includes(cleanedPath as RouteId)
    ? (cleanedPath as RouteId)
    : 'home';

  let treatmentParam: string | undefined;
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    treatmentParam = params.get('treatment') ?? undefined;
  }

  return { route, treatmentParam };
}

function updateMetaTag(selector: string, content: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  if (element) {
    element.setAttribute('content', content);
  }
}

function AppContent() {
  const [locationState, setLocationState] = useState<ParsedHash>(() =>
    parseHashLocation()
  );

  // Sync with browser hash changes (back/forward or manual hash edits)
  useEffect(() => {
    const handleHashChange = () => {
      setLocationState(parseHashLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Dynamically update unique <title>, meta description, Open Graph, and canonical URL per page
  useEffect(() => {
    const meta = ROUTES[locationState.route];
    const currentUrl = `${window.location.origin}${window.location.pathname}${meta.hash}`;
    document.title = meta.title;
    updateMetaTag('meta[name="description"]', meta.description);
    updateMetaTag('meta[property="og:title"]', meta.title);
    updateMetaTag('meta[property="og:description"]', meta.description);
    updateMetaTag('meta[name="twitter:title"]', meta.title);
    updateMetaTag('meta[name="twitter:description"]', meta.description);

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);
  }, [locationState.route]);

  const navigate = useCallback((route: RouteId, query?: string) => {
    const baseHash = ROUTES[route].hash;
    const targetHash = query ? `${baseHash}?${query}` : baseHash;

    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setLocationState(parseHashLocation());
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const renderPage = () => {
    switch (locationState.route) {
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'treatments':
        return <TreatmentsPage onNavigate={navigate} />;
      case 'gallery':
        return <GalleryPage />;
      case 'patient-stories':
        return <PatientStoriesPage onNavigate={navigate} />;
      case 'book-appointment':
        return (
          <BookAppointmentPage initialTreatment={locationState.treatmentParam} />
        );
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <Layout activeRoute={locationState.route} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}

export default function App() {
  return (
    <>
      <DebugErrorBoundary>
        <AppContent />
      </DebugErrorBoundary>
      <DebugPanel />
    </>
  );
}
