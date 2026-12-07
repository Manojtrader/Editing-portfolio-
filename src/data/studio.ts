export const BRAND = {
  name: 'MANOJ / VISUALS',
  title: 'Video Editor & Motion Designer',
  tagline: 'Turning Ideas Into Digital Experiences',
  whatsappDisplay: '+91 97800 30414',
  whatsappDigits: '919780030414',
  websiteShowcaseUrl: 'https://premium-business-websites-sandy.vercel.app/',
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello Manoj, I explored MANOJ / VISUALS and would like to discuss a video editing or motion graphics project for my brand.';

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || DEFAULT_WHATSAPP_MESSAGE;
  return `https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Professional Video Editing',
    description:
      'Precision pacing, narrative structure, sound design, and color grading that turn raw camera footage into cohesive visual stories.',
    deliverables: 'Narrative Cut · Sound Design · Color Grading',
  },
  {
    number: '02',
    title: 'Cinematic Promotional Reels',
    description:
      'High-retention vertical reels engineered for the first three seconds, combining speed ramps, kinetic hooks, and dynamic transitions.',
    deliverables: '9:16 Vertical · Hook Engineering · Beat Sync',
  },
  {
    number: '03',
    title: 'Motion Graphics',
    description:
      'Custom typographic animation, 3D-tracked callouts, mixed-media collages, and data storytelling built to clarify complex ideas.',
    deliverables: 'Kinetic Type · 3D Tracking · Visual Explainers',
  },
  {
    number: '04',
    title: 'Product and Jewellery Videos',
    description:
      'Macro detail showcases with warm specular lighting, tactile transitions, and luxury brand framing tailored for fine jewellery and watches.',
    deliverables: 'Macro Framing · Luxury Pacing · Brand Reveal',
  },
  {
    number: '05',
    title: 'Real Estate Promotional Videos',
    description:
      'Architectural walkthroughs, aerial site overlays, and motion-tracked property highlights designed to present spaces with authority.',
    deliverables: 'Property Tours · Aerial Callouts · 3D Titles',
  },
  {
    number: '06',
    title: 'Social Media Video Content',
    description:
      'Platform-native short-form edits optimized for Instagram Reels, YouTube Shorts, and high-impact creator campaigns.',
    deliverables: 'Short-Form Rhythm · Captions · Multi-Ratio Export',
  },
  {
    number: '07',
    title: 'Brand Films and Business Promos',
    description:
      'Commercial showcase films for studios, gyms, hospitality venues, and modern businesses seeking an unmistakable visual identity.',
    deliverables: 'Brand Storytelling · Facility Tours · Commercials',
  },
];

export interface WebsiteConcept {
  id: string;
  sector: string;
  headline: string;
  summary: string;
  highlights: string;
}

export const WEBSITE_CONCEPTS: WebsiteConcept[] = [
  {
    id: 'jewellery',
    sector: 'Jewellery Businesses',
    headline: 'Heritage & Fine Jewellery Storefronts',
    summary:
      'Editorial product galleries, warm gold-on-obsidian palettes, and bespoke bridal collection showcases.',
    highlights: 'Collection Lookbooks · High-Res Detail · Direct Enquiry',
  },
  {
    id: 'real-estate',
    sector: 'Real Estate Businesses',
    headline: 'Property & Architectural Portals',
    summary:
      'Project masterplans, residence galleries, neighborhood highlights, and site-visit booking flows.',
    highlights: 'Property Showcases · Floor Plans · Site Visit CTA',
  },
  {
    id: 'restaurants',
    sector: 'Restaurants',
    headline: 'Fine Dining & Culinary Experiences',
    summary:
      'Atmosphere-driven menus, chef story sections, signature dish photography, and table reservation prompts.',
    highlights: 'Interactive Menus · Ambiance First · Table Booking',
  },
  {
    id: 'gyms',
    sector: 'Gyms',
    headline: 'Athletic & Performance Club Platforms',
    summary:
      'High-contrast training environments, membership tiers, coach profiles, and transformation-ready layouts.',
    highlights: 'Facility Showcase · Membership Plans · Trial Booking',
  },
];
