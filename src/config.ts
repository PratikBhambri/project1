/**
 * Bright Smile Dental Clinic — Central Site Configuration
 * Update these details to customize the clinic contact info, hours, and links.
 * Note: All values below are fictional placeholders for demonstration purposes.
 */
export interface OpeningHourRow {
  days: string;
  hours: string;
  note?: string;
}

export const CONFIG = {
  businessName: 'Bright Smile Dental Clinic',
  shortName: 'Bright Smile',
  locationShort: 'Janakpuri, New Delhi',
  phoneDisplay: '+91 11 4000 0000',
  phoneHref: 'tel:+911140000000',
  whatsappNumber: '919999999999', // Placeholder number in international format without '+'
  email: 'hello@brightsmile-demo.example',
  address: 'B-14, Ground Floor, Block B1, Janakpuri, New Delhi 110058',
  landmark: 'Near Janakpuri East Metro Station (Exit Gate 2)',
  mapsLink: 'https://maps.google.com/?q=Janakpuri+New+Delhi+110058',
  openingHours: [
    { days: 'Monday – Friday', hours: '9:30 AM – 7:30 PM' },
    { days: 'Saturday', hours: '9:30 AM – 6:30 PM' },
    { days: 'Sunday', hours: '10:00 AM – 2:00 PM', note: 'By prior appointment' },
  ] as OpeningHourRow[],
  hoursSummary: 'Mon–Sat: 9:30 AM – 7:30 PM · Sun: 10:00 AM – 2:00 PM',
  googleAnalyticsId: 'G-XXXXXXXXXX', // Placeholder only — no tracking script is loaded
  demoFooterNote: 'Demo concept by Aurevo Studio. All names and details are fictional.',
  medicalDisclaimer:
    'General information only: Content on this website is intended for general educational awareness and does not constitute a clinical diagnosis or personalised medical advice. Please consult a qualified dentist for an individual assessment.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${encoded}`;
}
