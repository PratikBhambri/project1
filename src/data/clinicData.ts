export type RouteId =
  | 'home'
  | 'about'
  | 'treatments'
  | 'gallery'
  | 'patient-stories'
  | 'book-appointment';

export interface RouteMeta {
  id: RouteId;
  hash: string;
  navLabel: string;
  title: string;
  description: string;
}

export const CLINIC_IMAGES = {
  hero: {
    src: './images/bs-hero.webp',
    alt: 'Modern dental clinic reception in white and teal with natural daylight and a potted plant on the counter',
    width: 1408,
    height: 768,
  },
  treatmentRoom: {
    src: './images/bs-treatment-room.webp',
    alt: 'Clean dental treatment room with a white and soft teal ergonomic chair and modern dental equipment',
    width: 1408,
    height: 768,
  },
  cleaning: {
    src: './images/bs-cleaning.webp',
    alt: 'White and teal toothbrush, plain white toothpaste tube, and a clear glass of water on a clean white shelf',
    width: 1200,
    height: 896,
  },
  kids: {
    src: './images/bs-kids.webp',
    alt: 'Bright, welcoming children waiting nook with small teal and wooden chairs, picture books, and plush soft toys',
    width: 1200,
    height: 896,
  },
  sterilisation: {
    src: './images/bs-sterilisation.webp',
    alt: 'Dental sterilisation station with instruments packed in sealed autoclave pouches on a stainless steel tray',
    width: 1200,
    height: 896,
  },
  checkup: {
    src: './images/bs-checkup.webp',
    alt: 'Clean dental mirror, explorer probe, and stainless steel tray of examination instruments on a white surface',
    width: 1200,
    height: 896,
  },
  fillings: {
    src: './images/bs-fillings.webp',
    alt: 'Top-down view of a white dental tray with a tooth-coloured ceramic shade guide and neat restorative instruments',
    width: 1200,
    height: 896,
  },
  rootCanal: {
    src: './images/bs-root-canal.webp',
    alt: 'Silver dental handpiece beside an anatomical tooth cross-section model on a clean white table',
    width: 1200,
    height: 896,
  },
  bracesAligners: {
    src: './images/bs-braces-aligners.webp',
    alt: 'Transparent clear orthodontic aligner tray beside a clean white anatomical model of straight teeth',
    width: 1200,
    height: 896,
  },
  digitalImaging: {
    src: './images/bs-digital-imaging.webp',
    alt: 'Bright white and teal dental X-ray room corner with wall-mounted imaging arm and blank widescreen monitor',
    width: 1200,
    height: 896,
  },
  clinicEntrance: {
    src: './images/bs-clinic-entrance.webp',
    alt: 'Daytime ground-floor clinic entrance with glass door, unmarked white signboard, teal trim, and potted plants',
    width: 1200,
    height: 896,
  },
  whitening: {
    src: './images/bs-whitening.webp',
    alt: 'Ceramic tooth shade guide fan beside a clear whitening tray on a white porcelain dish and frosted glass bottle in a bright dental clinic',
    width: 1200,
    height: 896,
  },
  kidsDentistry: {
    src: './images/bs-kids-dentistry.webp',
    alt: 'Large anatomical smiling teeth teaching model beside a child-sized soft teal toothbrush and pastel mint rinse cup on a clean white clinic table',
    width: 1200,
    height: 896,
  },
  receptionLounge: {
    src: './images/bs-reception-lounge.webp',
    alt: 'Calm dental clinic waiting lounge with two light-grey armchairs, wooden side table with greenery, teal panelling, and sheer daylight curtains',
    width: 1200,
    height: 896,
  },
  autoclaveBay: {
    src: './images/bs-autoclave-bay.webp',
    alt: 'Modern white and teal dental sterilisation room countertop with stainless-steel benchtop vacuum autoclave, ultrasonic bath, and lidded instrument cassettes',
    width: 1200,
    height: 896,
  },
  hygieneStation: {
    src: './images/bs-hygiene-station.webp',
    alt: 'Spotless clinic preventive hygiene sink corner with white ceramic basin, soft teal tiles, rolled white cotton hand towels, and clear rinse cup',
    width: 1200,
    height: 896,
  },
  secondaryOperatory: {
    src: './images/bs-secondary-operatory.webp',
    alt: 'Second quiet sunlit dental operatory suite with ergonomic soft teal and white chair, articulated overhead lamp, frosted daylight window, and white cabinetry',
    width: 1200,
    height: 896,
  },
} as const;

export const ROUTES: Record<RouteId, RouteMeta> = {
  home: {
    id: 'home',
    hash: '#/',
    navLabel: 'Home',
    title: 'Bright Smile Dental Clinic | Gentle Dental Care in Janakpuri, New Delhi',
    description:
      'Calm, patient-first dental care in Janakpuri, New Delhi. Strict sterilisation protocols, unhurried care, and clear pricing discussions before treatment.',
  },
  about: {
    id: 'about',
    hash: '#/about',
    navLabel: 'About',
    title: 'About Our Clinic & Doctors | Bright Smile Dental Clinic Janakpuri',
    description:
      'Meet our fictional clinical team, learn about our calm consultation approach, and explore our ground-floor dental facilities in Janakpuri, New Delhi.',
  },
  treatments: {
    id: 'treatments',
    hash: '#/treatments',
    navLabel: 'Treatments',
    title: 'Dental Treatments | Bright Smile Dental Clinic Janakpuri',
    description:
      'Explore dental check-ups, cleaning, fillings, root canal care, braces and aligners, teeth whitening, and kids dentistry in Janakpuri, New Delhi.',
  },
  gallery: {
    id: 'gallery',
    hash: '#/gallery',
    navLabel: 'Gallery',
    title: 'Clinic Gallery & Facilities | Bright Smile Dental Clinic Janakpuri',
    description:
      'Preview our white and teal reception lounge, dental treatment room, sterilisation station, children waiting area, and clinic spaces in Janakpuri.',
  },
  'patient-stories': {
    id: 'patient-stories',
    hash: '#/patient-stories',
    navLabel: 'Patient Stories',
    title: 'Patient Stories (Sample Reviews) | Bright Smile Dental Clinic',
    description:
      'Read fictional sample patient reviews illustrating what a calm, transparent visit feels like at Bright Smile Dental Clinic in Janakpuri.',
  },
  'book-appointment': {
    id: 'book-appointment',
    hash: '#/book-appointment',
    navLabel: 'Book Appointment',
    title: 'Book an Appointment | Bright Smile Dental Clinic Janakpuri',
    description:
      'Request an appointment at Bright Smile Dental Clinic in Janakpuri via WhatsApp, view opening hours, call our front desk, or open directions in Google Maps.',
  },
};

export interface TrustPoint {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const TRUST_POINTS: TrustPoint[] = [
  {
    number: '01.',
    title: 'Multi-Stage Sterilisation Protocols',
    summary: 'Visible hygiene standards at every step of your visit.',
    detail:
      'Reusable dental instruments pass through ultrasonic cleaning, sealed sterilisation pouches, and Class-B autoclave cycles. Chair surfaces and handles are disinfected between every appointment.',
  },
  {
    number: '02.',
    title: 'Gentle, Unhurried Care',
    summary: 'Calm pacing designed for comfort, including nervous visitors.',
    detail:
      'We schedule generous appointment windows so you never feel rushed. Your dentist explains each step in plain language before starting and checks in regularly throughout your visit.',
  },
  {
    number: '03.',
    title: 'Clear Pricing Talk Before Treatment',
    summary: 'Open conversations about options and fees upfront.',
    detail:
      'After an examination, you receive a written treatment outline and an itemised fee estimate to review at your own pace—with zero pressure to proceed on the spot.',
  },
];

export interface TreatmentItem {
  id: string;
  name: string;
  category: 'Preventive' | 'Restorative' | 'Orthodontics & Cosmetic' | 'Paediatric';
  shortSummary: string;
  description: string;
  visitNote: string;
  iconKey:
    | 'checkup'
    | 'cleaning'
    | 'filling'
    | 'rootcanal'
    | 'aligners'
    | 'whitening'
    | 'kids';
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'check-ups',
    name: 'Dental Check-ups',
    category: 'Preventive',
    shortSummary: 'Thorough oral exams, gum checks, and calm preventive guidance.',
    description:
      'A gentle visual examination of teeth, gums, and bite alignment to spot early concerns before they become uncomfortable. Includes time to talk through daily brushing habits and any questions you have.',
    visitNote: 'Typical consultation: 20–30 minutes',
    iconKey: 'checkup',
    image: CLINIC_IMAGES.checkup,
  },
  {
    id: 'cleaning',
    name: 'Professional Cleaning & Scaling',
    category: 'Preventive',
    shortSummary: 'Ultrasonic plaque and tartar removal with gentle surface polishing.',
    description:
      'Removes hardened plaque deposits along the gumline that routine brushing cannot reach, followed by mild polishing to help keep gums comfortable and fresh.',
    visitNote: 'Usually completed in a single visit',
    iconKey: 'cleaning',
    image: CLINIC_IMAGES.cleaning,
  },
  {
    id: 'fillings',
    name: 'Tooth-Coloured Fillings',
    category: 'Restorative',
    shortSummary: 'Composite restorations matched closely to natural tooth shade.',
    description:
      'Designed to repair areas of minor decay or worn enamel while preserving as much healthy tooth structure as possible. Shade-matched composite resin blends neatly with neighbouring teeth.',
    visitNote: 'Local numbing discussed beforehand',
    iconKey: 'filling',
    image: CLINIC_IMAGES.fillings,
  },
  {
    id: 'root-canal',
    name: 'Root Canal Treatment',
    category: 'Restorative',
    shortSummary: 'Careful treatment aimed at relieving deep tooth irritation and saving the tooth.',
    description:
      'When decay or injury reaches the inner pulp of a tooth, root canal care cleans and seals the inner canals under local anaesthesia. Digital X-rays help guide each stage calmly and accurately.',
    visitNote: 'Often planned across 1–2 appointments',
    iconKey: 'rootcanal',
    image: CLINIC_IMAGES.rootCanal,
  },
  {
    id: 'braces-aligners',
    name: 'Braces & Clear Aligners',
    category: 'Orthodontics & Cosmetic',
    shortSummary: 'Structured orthodontic options for teens and adults.',
    description:
      'Following a bite assessment and scans, we discuss conventional ceramic/metal braces as well as removable clear aligner trays—outlining estimated timelines, care routines, and total costs clearly.',
    visitNote: 'Customised plan after bite evaluation',
    iconKey: 'aligners',
    image: CLINIC_IMAGES.bracesAligners,
  },
  {
    id: 'whitening',
    name: 'Teeth Whitening',
    category: 'Orthodontics & Cosmetic',
    shortSummary: 'Dentist-supervised shade brightening for surface staining.',
    description:
      'In-clinic or supervised take-home brightening options reviewed after checking enamel health and sensitivity. Suitability varies per individual and is always assessed prior to starting.',
    visitNote: 'Requires a prior check-up for suitability',
    iconKey: 'whitening',
    image: CLINIC_IMAGES.whitening,
  },
  {
    id: 'kids-dentistry',
    name: 'Kids Dentistry',
    category: 'Paediatric',
    shortSummary: 'Friendly, unhurried visits built to help children feel safe at the dentist.',
    description:
      'Tell-show-do introductions, gentle fluoride guidance, fissure sealants when appropriate, and routine growth checks for milk and permanent teeth in a relaxed environment.',
    visitNote: 'Parents welcome chairside throughout',
    iconKey: 'kids',
    image: CLINIC_IMAGES.kidsDentistry,
  },
];

export interface DoctorProfile {
  id: string;
  name: string;
  initials: string;
  credentials: string;
  role: string;
  experienceNote: string;
  languages: string;
  bio: string;
  focusAreas: string[];
  placeholderLabel: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-ananya',
    name: 'Dr. Ananya Deshmukh',
    initials: 'AD',
    credentials: 'BDS, MDS (Conservative Dentistry & Endodontics)',
    role: 'Lead Dentist & Founder (Fictional Profile)',
    experienceNote: '11+ years clinical practice (fictional)',
    languages: 'English, Hindi, Marathi',
    bio: 'Dr. Ananya founded Bright Smile with a straightforward idea: dental visits should feel calm, clear, and respectful of your time. She focuses on conservative tooth-saving care and taking extra time with patients who have avoided the dentist due to past anxiety.',
    focusAreas: [
      'Conservative restorations & root canal care',
      'Preventive check-ups & treatment planning',
      'Gentle care for anxious first-time visitors',
    ],
    placeholderLabel: 'Abstract Avatar · Dr. Ananya Deshmukh',
  },
  {
    id: 'dr-rohan',
    name: 'Dr. Rohan Malhotra',
    initials: 'RM',
    credentials: 'BDS, Fellowship in General & Paediatric Care',
    role: 'Associate Dentist (Fictional Profile)',
    experienceNote: '7+ years clinical practice (fictional)',
    languages: 'English, Hindi, Punjabi',
    bio: 'Dr. Rohan oversees routine preventive hygiene, children’s dental check-ups, and orthodontic coordination. Families appreciate his calm, explain-as-you-go approach that helps young visitors build comfortable lifelong dental habits.',
    focusAreas: [
      'Routine check-ups & gentle scaling',
      'Kids dentistry & preventive sealants',
      'Orthodontic & aligner coordination',
    ],
    placeholderLabel: 'Abstract Avatar · Dr. Rohan Malhotra',
  },
];

export interface ClinicFacility {
  title: string;
  description: string;
}

export const CLINIC_FACILITIES: ClinicFacility[] = [
  {
    title: 'Two Quiet Operatory Suites',
    description:
      'Ergonomic dental chairs in softly lit, acoustically calm rooms with clear overhead displays for explaining X-rays.',
  },
  {
    title: 'Dedicated Sterilisation Bay',
    description:
      'Separated instrument processing area equipped with ultrasonic bath, pouch sealer, and Class-B vacuum autoclave.',
  },
  {
    title: 'Digital Intraoral Imaging',
    description:
      'Low-dose digital X-ray sensors and intraoral camera so you can see and understand what your dentist sees.',
  },
  {
    title: 'Ground-Floor Accessibility',
    description:
      'Step-free entry in Block B1, Janakpuri with comfortable seating for senior citizens and strollers.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Patient Areas' | 'Clinical Suites';
  badgeLabel: string;
  caption: string;
  altText: string;
  image?: {
    src: string;
    width: number;
    height: number;
  };
  placeholderMotif?: 'reception' | 'operatory' | 'sterilisation' | 'imaging' | 'kids' | 'exterior';
  recommendedRatio: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'reception-lounge',
    title: 'Reception & Waiting Lounge',
    category: 'Patient Areas',
    badgeLabel: 'Clinic Photo 01',
    caption:
      'White and teal reception desk with natural daylight, indoor greenery, and calm seating for unhurried check-in.',
    altText: CLINIC_IMAGES.receptionLounge.alt,
    image: {
      src: CLINIC_IMAGES.receptionLounge.src,
      width: CLINIC_IMAGES.receptionLounge.width,
      height: CLINIC_IMAGES.receptionLounge.height,
    },
    recommendedRatio: '16:9 Landscape',
  },
  {
    id: 'treatment-room',
    title: 'Primary Treatment Room',
    category: 'Clinical Suites',
    badgeLabel: 'Clinic Photo 02',
    caption:
      'Bright, uncluttered dental treatment suite with ergonomic chair, overhead lamp, and tidy clinical cabinetry.',
    altText: CLINIC_IMAGES.treatmentRoom.alt,
    image: {
      src: CLINIC_IMAGES.treatmentRoom.src,
      width: CLINIC_IMAGES.treatmentRoom.width,
      height: CLINIC_IMAGES.treatmentRoom.height,
    },
    recommendedRatio: '16:9 Landscape',
  },
  {
    id: 'sterilisation-station',
    title: 'Dedicated Sterilisation Station',
    category: 'Clinical Suites',
    badgeLabel: 'Clinic Photo 03',
    caption:
      'Dedicated instrument reprocessing station with stainless steel tools sealed in autoclave pouches on a sterile tray.',
    altText: CLINIC_IMAGES.autoclaveBay.alt,
    image: {
      src: CLINIC_IMAGES.autoclaveBay.src,
      width: CLINIC_IMAGES.autoclaveBay.width,
      height: CLINIC_IMAGES.autoclaveBay.height,
    },
    recommendedRatio: '4:3 Landscape',
  },
  {
    id: 'kids-waiting-area',
    title: 'Children’s Waiting Area',
    category: 'Patient Areas',
    badgeLabel: 'Clinic Photo 04',
    caption:
      'Cheerful, calm corner with small chairs, picture books, and soft toys to help young visitors feel comfortable.',
    altText: CLINIC_IMAGES.kids.alt,
    image: {
      src: CLINIC_IMAGES.kids.src,
      width: CLINIC_IMAGES.kids.width,
      height: CLINIC_IMAGES.kids.height,
    },
    recommendedRatio: '4:3 Landscape',
  },
  {
    id: 'preventive-hygiene',
    title: 'Preventive Hygiene & Care Essentials',
    category: 'Patient Areas',
    badgeLabel: 'Clinic Photo 05',
    caption:
      'Clean daily hygiene station supporting preventive check-ups, gentle scaling, and at-home brushing guidance.',
    altText: CLINIC_IMAGES.hygieneStation.alt,
    image: {
      src: CLINIC_IMAGES.hygieneStation.src,
      width: CLINIC_IMAGES.hygieneStation.width,
      height: CLINIC_IMAGES.hygieneStation.height,
    },
    recommendedRatio: '4:3 Landscape',
  },
  {
    id: 'digital-imaging',
    title: 'Consultation & Digital X-Ray Corner',
    category: 'Clinical Suites',
    badgeLabel: 'Placeholder Slot 06',
    caption:
      'Chairside review screen where your dentist walks through digital images and treatment options in plain language.',
    altText: CLINIC_IMAGES.digitalImaging.alt,
    image: {
      src: CLINIC_IMAGES.digitalImaging.src,
      width: CLINIC_IMAGES.digitalImaging.width,
      height: CLINIC_IMAGES.digitalImaging.height,
    },
    placeholderMotif: 'imaging',
    recommendedRatio: '4:3 Landscape · Replace with photo',
  },
  {
    id: 'secondary-operatory',
    title: 'Secondary Quiet Operatory Suite',
    category: 'Clinical Suites',
    badgeLabel: 'Placeholder Slot 07',
    caption:
      'Dedicated second suite scheduled for restorative visits, orthodontic check-ins, and longer calm appointments.',
    altText: CLINIC_IMAGES.secondaryOperatory.alt,
    image: {
      src: CLINIC_IMAGES.secondaryOperatory.src,
      width: CLINIC_IMAGES.secondaryOperatory.width,
      height: CLINIC_IMAGES.secondaryOperatory.height,
    },
    placeholderMotif: 'operatory',
    recommendedRatio: '4:3 Landscape · Replace with photo',
  },
  {
    id: 'clinic-entrance',
    title: 'Ground-Floor Entrance, Janakpuri',
    category: 'Patient Areas',
    badgeLabel: 'Placeholder Slot 08',
    caption:
      'Step-free ground-floor access near Janakpuri East Metro with clear clinic signage and convenient neighbourhood parking.',
    altText: CLINIC_IMAGES.clinicEntrance.alt,
    image: {
      src: CLINIC_IMAGES.clinicEntrance.src,
      width: CLINIC_IMAGES.clinicEntrance.width,
      height: CLINIC_IMAGES.clinicEntrance.height,
    },
    placeholderMotif: 'exterior',
    recommendedRatio: '4:3 Landscape · Replace with photo',
  },
];

export interface PatientStory {
  id: string;
  patientName: string;
  neighbourhood: string;
  visitType: string;
  dateLabel: string;
  quote: string;
  highlight: string;
}

export const PATIENT_STORIES: PatientStory[] = [
  {
    id: 'story-1',
    patientName: 'Meera K.',
    neighbourhood: 'Janakpuri, New Delhi',
    visitType: 'Check-up & Cleaning',
    dateLabel: 'Sample review · Jan 2026',
    quote:
      'I had put off a dental check-up for three years because clinic visits usually make me tense. Dr. Ananya paused to explain every instrument beforehand, walked me through the fees before starting my cleaning, and kept the pace genuinely calm.',
    highlight: 'Unhurried explanation & upfront fee clarity',
  },
  {
    id: 'story-2',
    patientName: 'Rajeev S.',
    neighbourhood: 'Vikaspuri, New Delhi',
    visitType: 'Root Canal Consultation',
    dateLabel: 'Sample review · Feb 2026',
    quote:
      'What stood out immediately was how orderly and spotless the operatory looked—even opening freshly sealed pouches in front of me. Every appointment started close to time and I always knew what the next step would involve.',
    highlight: 'Visible hygiene & punctual scheduling',
  },
  {
    id: 'story-3',
    patientName: 'Priya & Aarav T.',
    neighbourhood: 'Janakpuri Block C',
    visitType: 'Kids Dentistry',
    dateLabel: 'Sample review · Mar 2026',
    quote:
      'It was my seven-year-old son’s very first visit to a dentist. Dr. Rohan let him inspect the mirror and tiny air brush first, so he stayed relaxed the entire time. I could sit right beside him and ask all my questions about brushing.',
    highlight: 'Patient, child-friendly first visit',
  },
  {
    id: 'story-4',
    patientName: 'Harish B.',
    neighbourhood: 'Hari Nagar, New Delhi',
    visitType: 'Tooth-Coloured Filling',
    dateLabel: 'Sample review · Apr 2026',
    quote:
      'Booking over WhatsApp was straightforward and the ground-floor entrance was very convenient for my parents as well. The doctor showed me the digital X-ray on screen and outlined two options clearly without rushing my decision.',
    highlight: 'Ground-floor access & clear options',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-first-visit',
    question: 'What happens during a first dental check-up?',
    answer:
      'Your first visit begins with a calm conversation about any concerns or medical history, followed by a gentle examination of your teeth and gums. If an X-ray or treatment is advisable, your dentist explains why and shares an itemised estimate before anything is scheduled.',
  },
  {
    id: 'faq-pricing',
    question: 'Will I know the estimated cost before starting treatment?',
    answer:
      'Yes. We believe in transparent fee conversations before any procedure begins. After your check-up, you receive a written summary of suggested options and approximate fees so you can decide comfortably.',
  },
  {
    id: 'faq-sterilisation',
    question: 'How are dental instruments sterilised between patients?',
    answer:
      'Reusable instruments undergo ultrasonic cleaning, inspection, individual pouch sealing, and Class-B autoclave sterilisation. Sealed pouches are opened chairside, and treatment surfaces are disinfected between every patient.',
  },
  {
    id: 'faq-anxiety',
    question: 'I feel nervous at dental clinics. How can I let the team know?',
    answer:
      'Simply mention it in your WhatsApp appointment request or at reception. We can allow extra time for your visit, explain each step before starting, and agree on a simple hand signal so you can pause whenever you like.',
  },
  {
    id: 'faq-kids',
    question: 'At what age can children visit for a routine check-up?',
    answer:
      'Families often bring children for gentle familiarity visits once their early teeth appear or around age three onwards. Parents are welcome to stay right next to the chair throughout the appointment.',
  },
  {
    id: 'faq-booking',
    question: 'How does booking via WhatsApp work?',
    answer:
      'Fill in your name, phone number, treatment of interest, and preferred time slot on our Book Appointment page. Clicking submit opens WhatsApp with your request prefilled so our front desk can confirm an available slot directly.',
  },
];
