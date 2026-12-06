import React, { useEffect, useState } from 'react';

// Flip to false before delivering a client site to completely disable the debug panel,
// console/window listeners, and error-panel UI.
export const SHOW_DEBUG = false;

declare const __APP_BUILD_TIME__: string | undefined;

const APP_BUILD_TIME =
  typeof __APP_BUILD_TIME__ !== 'undefined' ? __APP_BUILD_TIME__ : 'dev-runtime';

export type DebugLogKind =
  | 'window-error'
  | 'unhandledrejection'
  | 'console-error'
  | 'console-warn'
  | 'react-error';

export interface DebugLogEntry {
  id: number;
  timestamp: string;
  kind: DebugLogKind;
  message: string;
  details?: string;
}

type StoreListener = () => void;

let nextEntryId = 1;
let entries: DebugLogEntry[] = [];
let openRequested = false;
let listenersInstalled = false;
const storeListeners = new Set<StoreListener>();

function notifyListeners() {
  storeListeners.forEach((listener) => listener());
}

function formatArg(arg: unknown): string {
  if (arg instanceof Error) {
    return arg.stack ? `${arg.name}: ${arg.message}\n${arg.stack}` : `${arg.name}: ${arg.message}`;
  }
  if (typeof arg === 'string') return arg;
  if (typeof arg === 'undefined') return 'undefined';
  if (arg === null) return 'null';
  try {
    return JSON.stringify(arg, null, 2);
  } catch {
    return String(arg);
  }
}

function addLogEntry(kind: DebugLogKind, message: string, details?: string, autoOpen = false) {
  const now = new Date();
  const timestamp = now.toTimeString().slice(0, 8);
  entries = [
    ...entries,
    {
      id: nextEntryId++,
      timestamp,
      kind,
      message,
      details,
    },
  ];
  if (autoOpen) {
    openRequested = true;
  }
  notifyListeners();
}

function clearLogEntries() {
  entries = [];
  notifyListeners();
}

function installGlobalDebugCapture() {
  if (!SHOW_DEBUG || listenersInstalled || typeof window === 'undefined') {
    return;
  }
  listenersInstalled = true;

  // 1. Capture window "error" events (message, file, line number)
  window.addEventListener('error', (event: ErrorEvent) => {
    const file = event.filename || 'unknown file';
    const line = typeof event.lineno === 'number' ? event.lineno : 0;
    const col = typeof event.colno === 'number' ? event.colno : 0;
    const msg = event.message || (event.error instanceof Error ? event.error.message : 'Unknown window error');
    const locationDetail = `File: ${file}:${line}${col ? `:${col}` : ''}`;
    const stackDetail =
      event.error instanceof Error && event.error.stack ? `\n${event.error.stack}` : '';
    addLogEntry('window-error', msg, `${locationDetail}${stackDetail}`);
  });

  // 2. Capture "unhandledrejection" events
  window.addEventListener('unhandledrejection', (event: PromiseRejectionEvent) => {
    const reason = event.reason;
    const msg =
      reason instanceof Error
        ? `${reason.name}: ${reason.message}`
        : `Unhandled Promise Rejection: ${formatArg(reason)}`;
    const details = reason instanceof Error && reason.stack ? reason.stack : undefined;
    addLogEntry('unhandledrejection', msg, details);
  });

  // 3. Wrap console.error and console.warn so they still print normally
  const originalError = console.error.bind(console);
  const originalWarn = console.warn.bind(console);

  console.error = (...args: unknown[]) => {
    originalError(...args);
    try {
      const formatted = args.map(formatArg).join(' ');
      addLogEntry('console-error', formatted || '(empty console.error)');
    } catch {
      // Never throw from debug wrapper
    }
  };

  console.warn = (...args: unknown[]) => {
    originalWarn(...args);
    try {
      const formatted = args.map(formatArg).join(' ');
      addLogEntry('console-warn', formatted || '(empty console.warn)');
    } catch {
      // Never throw from debug wrapper
    }
  };
}

// Install immediately on module load when SHOW_DEBUG is enabled so early errors are captured
installGlobalDebugCapture();

interface DebugErrorBoundaryProps {
  children: React.ReactNode;
}

interface DebugErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  componentStack: string;
}

export class DebugErrorBoundary extends React.Component<
  DebugErrorBoundaryProps,
  DebugErrorBoundaryState
> {
  constructor(props: DebugErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
      componentStack: '',
    };
  }

  static getDerivedStateFromError(error: Error): Partial<DebugErrorBoundaryState> {
    return {
      hasError: true,
      errorMessage: error?.message ? `${error.name || 'Error'}: ${error.message}` : String(error),
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    const errorMessage = error?.message
      ? `${error.name || 'Error'}: ${error.message}`
      : String(error);
    const componentStack = errorInfo?.componentStack?.trim() || 'No component stack available';
    const stackDetails = [
      error?.stack ? `Error stack:\n${error.stack}` : '',
      `Component stack:\n${componentStack}`,
    ]
      .filter(Boolean)
      .join('\n\n');

    this.setState({
      hasError: true,
      errorMessage,
      componentStack,
    });

    if (SHOW_DEBUG) {
      addLogEntry('react-error', errorMessage, stackDetails, true);
    }
  }

  private handleReset = () => {
    this.setState({
      hasError: false,
      errorMessage: '',
      componentStack: '',
    });
  };

  render() {
    if (!SHOW_DEBUG) {
      return this.props.children;
    }

    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 px-4 py-12 text-slate-900">
          <div className="mx-auto max-w-2xl rounded-xl border border-red-200 bg-white p-6 shadow-sm">
            <h1 className="font-display text-lg font-bold text-red-700">
              Application Render Error Caught
            </h1>
            <p className="mt-2 text-sm text-slate-700">
              The React error boundary intercepted a crash so you do not see a blank screen. Full
              details have been logged in the Debug panel below.
            </p>
            <div className="mt-4 rounded-lg bg-slate-900 p-3 font-mono text-xs text-red-300 overflow-x-auto whitespace-pre-wrap">
              {this.state.errorMessage}
              {this.state.componentStack ? `\n\nComponent Stack:\n${this.state.componentStack}` : ''}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
              >
                Try rendering again
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                Reload page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const KIND_LABELS: Record<DebugLogKind, { label: string; badgeClass: string }> = {
  'window-error': {
    label: 'window.error',
    badgeClass: 'text-red-300',
  },
  unhandledrejection: {
    label: 'unhandledrejection',
    badgeClass: 'text-rose-300',
  },
  'console-error': {
    label: 'console.error',
    badgeClass: 'text-red-300',
  },
  'console-warn': {
    label: 'console.warn',
    badgeClass: 'text-amber-300',
  },
  'react-error': {
    label: 'react.boundary',
    badgeClass: 'text-fuchsia-300',
  },
};

export function DebugPanel() {
  const [isOpen, setIsOpen] = useState<boolean>(() => openRequested);
  const [logItems, setLogItems] = useState<DebugLogEntry[]>(() => entries);
  const [currentHash, setCurrentHash] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.hash || '(empty)' : ''
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!SHOW_DEBUG) return;

    installGlobalDebugCapture();

    const syncFromStore = () => {
      setLogItems([...entries]);
      if (openRequested) {
        setIsOpen(true);
        openRequested = false;
      }
    };

    storeListeners.add(syncFromStore);
    syncFromStore();

    const syncHash = () => {
      setCurrentHash(window.location.hash || '(empty)');
    };

    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    return () => {
      storeListeners.delete(syncFromStore);
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, []);

  if (!SHOW_DEBUG) {
    return null;
  }

  const buildLogText = () => {
    const header = [
      `Bright Smile Debug Log`,
      `Build Time: ${APP_BUILD_TIME}`,
      `Hash Route: ${window.location.hash || '(empty)'}`,
      `Total Entries: ${logItems.length}`,
      '---',
    ].join('\n');

    if (logItems.length === 0) {
      return `${header}\n(No errors or warnings logged)`;
    }

    const body = logItems
      .map((item) => {
        const line = `[${item.timestamp}] [${item.kind}] ${item.message}`;
        return item.details ? `${line}\n${item.details}` : line;
      })
      .join('\n\n');

    return `${header}\n${body}`;
  };

  const handleCopyLog = async () => {
    const text = buildLogText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy for restricted iframe contexts
      try {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        setCopied(false);
      }
    }
  };

  const handleToggle = () => {
    setCurrentHash(window.location.hash || '(empty)');
    setIsOpen((prev) => !prev);
  };

  const errorCount = logItems.filter((item) => item.kind !== 'console-warn').length;

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col items-start gap-2 font-sans">
      {isOpen && (
        <section
          aria-label="On-screen debug log panel"
          className="w-[calc(100vw-2.5rem)] max-w-lg rounded-xl border border-slate-700 bg-slate-950 text-slate-100 shadow-2xl overflow-hidden"
        >
          {/* Top Metadata Bar: Hash Route & Build Time */}
          <div className="border-b border-slate-800 bg-slate-900 px-3.5 py-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold text-teal-300">
                Debug Panel ({logItems.length})
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyLog}
                  className="rounded border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-100 hover:bg-slate-700 whitespace-nowrap"
                >
                  {copied ? 'Copied' : 'Copy log'}
                </button>
                <button
                  type="button"
                  onClick={clearLogEntries}
                  className="rounded border border-slate-700 bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-100 hover:bg-slate-700 whitespace-nowrap"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close debug panel"
                  className="rounded border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-300 hover:bg-slate-700 whitespace-nowrap"
                >
                  Close
                </button>
              </div>
            </div>

            <dl className="mt-2.5 grid grid-cols-1 gap-1 font-mono text-[11px] text-slate-300">
              <div className="flex items-baseline gap-2">
                <dt className="text-slate-500 shrink-0">Route:</dt>
                <dd className="truncate text-slate-100">{currentHash}</dd>
              </div>
              <div className="flex items-baseline gap-2">
                <dt className="text-slate-500 shrink-0">Build:</dt>
                <dd className="truncate tabular-nums text-slate-100">{APP_BUILD_TIME}</dd>
              </div>
            </dl>
          </div>

          {/* Scrollable Log Area */}
          <div className="max-h-72 overflow-y-auto p-3 font-mono text-[11px] leading-relaxed space-y-2.5">
            {logItems.length === 0 ? (
              <p className="py-6 text-center text-slate-500">
                No errors or warnings recorded in this session.
              </p>
            ) : (
              logItems.map((item) => {
                const meta = KIND_LABELS[item.kind];
                return (
                  <div
                    key={item.id}
                    className="rounded-lg border border-slate-800 bg-slate-900/90 p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px]">
                      <span className={`font-semibold ${meta.badgeClass}`}>{meta.label}</span>
                      <span className="tabular-nums text-slate-500">{item.timestamp}</span>
                    </div>
                    <p className="mt-1 break-words whitespace-pre-wrap text-slate-100">
                      {item.message}
                    </p>
                    {item.details && (
                      <pre className="mt-1.5 overflow-x-auto whitespace-pre-wrap break-words border-t border-slate-800 pt-1.5 text-[10px] text-slate-400">
                        {item.details}
                      </pre>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>
      )}

      {/* Floating bottom-left "Debug" toggle button */}
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-label="Toggle on-screen debug panel"
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-slate-800 whitespace-nowrap"
      >
        <span>Debug</span>
        {logItems.length > 0 && (
          <span
            className={`font-mono tabular-nums text-[11px] ${
              errorCount > 0 ? 'text-red-300' : 'text-amber-300'
            }`}
          >
            ({logItems.length})
          </span>
        )}
      </button>
    </div>
  );
}
