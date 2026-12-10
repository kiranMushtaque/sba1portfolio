import portraitImg from '../assets/images/saba-portrait.jpg';
import natureWaterImg from '../assets/images/nature-water.jpg';
import asiaWaterImg from '../assets/images/asia-water.jpg';
import natureCustomImg from '../assets/images/nature-custom.jpg';
import pardahCollectionImg from '../assets/images/pardah-collection.jpg';
import eventsGovernorImg from '../assets/images/events-governor-house.jpg';
import eventsUniversityImg from '../assets/images/events-university-activation.jpg';
import beyondMotorcycleImg from '../assets/images/beyond-motorcycle.jpg';
import beyondHennaImg from '../assets/images/beyond-henna-beauty.jpg';

export interface BrandProject {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  imageKey: ImageSlotKey;
  summary: string;
  deliverables: string[];
  strategicFocus: string;
  accentColor: string;
}

export interface EventExperience {
  id: number;
  code: string;
  title: string;
  venueOrHost: string;
  category: 'Governor House & Diplomatic' | 'Expos & Trade Fairs' | 'University & Youth' | 'Sports & Community';
  highlight: string;
  imageKey: 'eventsGovernor' | 'eventsUniversity';
}

export type ImageSlotKey =
  | 'portrait'
  | 'natureWater'
  | 'asiaWater'
  | 'natureCustom'
  | 'pardahCollection'
  | 'eventsGovernor'
  | 'eventsUniversity'
  | 'beyondMotorcycle'
  | 'beyondHenna';

export interface ImageSlotMeta {
  key: ImageSlotKey;
  label: string;
  section: string;
  defaultUrl: string;
  aspectHint: string;
}

export const DEFAULT_IMAGES: Record<ImageSlotKey, string> = {
  portrait: portraitImg,
  natureWater: natureWaterImg,
  asiaWater: asiaWaterImg,
  natureCustom: natureCustomImg,
  pardahCollection: pardahCollectionImg,
  eventsGovernor: eventsGovernorImg,
  eventsUniversity: eventsUniversityImg,
  beyondMotorcycle: beyondMotorcycleImg,
  beyondHenna: beyondHennaImg,
};

export const IMAGE_SLOTS_META: ImageSlotMeta[] = [
  {
    key: 'portrait',
    label: 'Saba Shah — Hero & About Portrait',
    section: 'Home / Hero',
    defaultUrl: DEFAULT_IMAGES.portrait,
    aspectHint: '3:4 Vertical Portrait',
  },
  {
    key: 'natureWater',
    label: 'Nature Water — Brand Visual',
    section: 'Portfolio — Brands',
    defaultUrl: DEFAULT_IMAGES.natureWater,
    aspectHint: '4:5 Editorial Frame',
  },
  {
    key: 'asiaWater',
    label: 'Asia Water — Brand Visual',
    section: 'Portfolio — Brands',
    defaultUrl: DEFAULT_IMAGES.asiaWater,
    aspectHint: '4:5 Editorial Frame',
  },
  {
    key: 'natureCustom',
    label: 'Nature Custom — Brand Visual',
    section: 'Portfolio — Brands',
    defaultUrl: DEFAULT_IMAGES.natureCustom,
    aspectHint: '4:5 Editorial Frame',
  },
  {
    key: 'pardahCollection',
    label: 'Pardah Collection — Fashion Visual',
    section: 'Portfolio — Brands',
    defaultUrl: DEFAULT_IMAGES.pardahCollection,
    aspectHint: '4:5 Editorial Frame',
  },
  {
    key: 'eventsGovernor',
    label: 'Governor House & Corporate Expos Visual',
    section: 'Events & Activations',
    defaultUrl: DEFAULT_IMAGES.eventsGovernor,
    aspectHint: '16:10 Landscape',
  },
  {
    key: 'eventsUniversity',
    label: 'University & League Activations Visual',
    section: 'Events & Activations',
    defaultUrl: DEFAULT_IMAGES.eventsUniversity,
    aspectHint: '16:10 Landscape',
  },
  {
    key: 'beyondMotorcycle',
    label: 'Motorcycle Riding & Exploring Visual',
    section: 'Beyond Work',
    defaultUrl: DEFAULT_IMAGES.beyondMotorcycle,
    aspectHint: '16:10 Landscape',
  },
  {
    key: 'beyondHenna',
    label: 'Makeup, Beauty & Henna Art Visual',
    section: 'Beyond Work',
    defaultUrl: DEFAULT_IMAGES.beyondHenna,
    aspectHint: '16:10 Landscape',
  },
];

export const HERO_CONTENT = {
  name: 'Saba Shah',
  location: 'Karachi, Pakistan',
  tagline: 'Building Brands. Creating Experiences. Making Things Happen.',
  pillars: [
    'Brand Management',
    'Marketing',
    'Digital Strategy',
    'Event & Partnership Management',
  ],
  welcomePrimary:
    'Welcome to my professional portfolio. I am a marketing and brand management professional with experience in brand development, digital marketing, social media management, event partnerships and business operations.',
  welcomeSecondary:
    'I enjoy building brand identities, developing creative marketing ideas, managing collaborations and turning opportunities into successful projects.',
};

export const ABOUT_CONTENT = {
  lead: 'I am a marketing and brand management professional with practical experience in brand development, marketing communications, social media management, event coordination and business operations.',
  journey:
    'My professional journey combines creative thinking, strategic planning, communication and execution. I enjoy exploring new opportunities, building professional relationships and creating meaningful brand experiences.',
  pillars: [
    {
      number: '01',
      title: 'Creative Thinking',
      detail: 'Translating brand vision into resonant storytelling, distinct positioning, and visual concepts.',
    },
    {
      number: '02',
      title: 'Strategic Planning',
      detail: 'Aligning market positioning, competitor insights, and digital roadmaps for sustainable brand growth.',
    },
    {
      number: '03',
      title: 'Communication & Partnerships',
      detail: 'Cultivating high-trust relationships with stakeholders, influencers, universities, and institutions.',
    },
    {
      number: '04',
      title: 'On-Ground Execution',
      detail: 'Delivering seamless end-to-end campaigns, corporate activations, and high-visibility events.',
    },
  ],
};

export const EXPERIENCE_CONTENT = {
  currentRole: {
    title: 'Brand Manager',
    company: 'Nature',
    location: 'Karachi, Pakistan',
    badge: 'Flagship Leadership Role',
    summary:
      'Spearheading holistic brand architecture, market positioning, multi-channel digital campaigns, and institutional event partnerships.',
    responsibilities: [
      'Brand management and positioning.',
      'Social media strategy and content planning.',
      'Digital marketing and promotional campaigns.',
      'Marketing communications and brand storytelling.',
      'Campaign planning and execution.',
      'Competitor analysis and market positioning.',
      'Influencer and barter collaborations.',
      'Event partnerships and brand activations.',
      'Coordination with creative and design teams.',
      'Customer engagement and promotional strategies.',
    ],
  },
  previousExperience: {
    title: 'Previous Experience',
    subtitle: 'Marketing Coordination, Administration & Business Operations',
    badge: 'Operational Foundation',
    summary:
      'Built strong organizational discipline across office operations, executive documentation, promotional coordination, and stakeholder communication.',
    responsibilities: [
      'Administrative coordination and office operations.',
      'Documentation and organizational management.',
      'Marketing coordination and promotional activities.',
      'Business communication and operational support.',
    ],
  },
};

export const BRAND_PROJECTS: BrandProject[] = [
  {
    id: 'nature-water',
    index: '01',
    name: 'Nature Water',
    subtitle: 'Pure Bottled Water in Pakistan',
    category: 'FMCG & Consumer Brand Management',
    imageKey: 'natureWater',
    summary:
      'Brand management, positioning, digital campaigns, product marketing, promotional activities and brand partnerships.',
    deliverables: [
      'Brand Positioning & Storytelling',
      'Digital & Social Media Campaigns',
      'Product Marketing & Retail Visibility',
      'Strategic Event & Institutional Partnerships',
    ],
    strategicFocus:
      'Elevated everyday hydration into a trusted lifestyle & institutional partner across expos, universities, sports leagues, and diplomatic venues.',
    accentColor: '#2C4A3E',
  },
  {
    id: 'asia-water',
    index: '02',
    name: 'Asia Water',
    subtitle: 'Clean & Lab-Tested Water Delivery',
    category: 'B2B / Bulk & Distributor Marketing',
    imageKey: 'asiaWater',
    summary:
      'Promotional campaigns, bulk sales marketing, distributor-focused promotions and advertising communication.',
    deliverables: [
      'Bulk Sales Marketing Campaigns',
      'Distributor-Focused Promotions',
      'Trust & Lab-Quality Brand Messaging',
      'Commercial Advertising Communication',
    ],
    strategicFocus:
      'Designed targeted trade & bulk-delivery campaigns emphasizing lab-tested purity, distributor incentives, and reliable commercial supply.',
    accentColor: '#2E4756',
  },
  {
    id: 'nature-custom',
    index: '03',
    name: 'Nature Custom',
    subtitle: 'Custom Business Labels & Bespoke Bottled Water',
    category: 'B2B Corporate Branding & Packaging',
    imageKey: 'natureCustom',
    summary:
      'Custom-branded bottled water, corporate branding, brand identity and promotional communication.',
    deliverables: [
      'Custom-Branded Bottle Identity',
      'Corporate Hospitality Positioning',
      'B2B Client Pitch & Promotional Collateral',
      'Bespoke Label Coordination with Design Teams',
    ],
    strategicFocus:
      'Positioned custom-labeled bottled water as a refined branding touchpoint for corporate boardrooms, hospitality venues, and VIP events.',
    accentColor: '#9A6B4C',
  },
  {
    id: 'pardah-collection',
    index: '04',
    name: 'Pardah Collection',
    subtitle: 'Modest & Conceptual Fashion Label',
    category: 'Fashion Brand Identity & Creative Direction',
    imageKey: 'pardahCollection',
    summary:
      'Fashion brand development, brand identity, positioning, creative direction and digital marketing concepts.',
    deliverables: [
      'Fashion Brand Development & Naming Ethos',
      'Brand Identity & Aesthetic Positioning',
      'Editorial Creative Direction',
      'Digital Launch & Social Content Concepts',
    ],
    strategicFocus:
      'Crafted a refined contemporary modest fashion identity blending grace, conceptual silhouettes, and modern digital storytelling.',
    accentColor: '#7A5442',
  },
];

export const EVENTS_ROLE =
  'Brand Manager | Event & Partnership Management | Marketing & Project Coordination';

export const SELECTED_EVENTS: EventExperience[] = [
  {
    id: 1,
    code: '01',
    title: 'EXPO Events',
    venueOrHost: 'Major Exhibition Centres',
    category: 'Expos & Trade Fairs',
    highlight: 'High-footfall exhibition brand pavilions, visitor engagement, and corporate visibility.',
    imageKey: 'eventsGovernor',
  },
  {
    id: 2,
    code: '02',
    title: "PTBPL Women's Cricket League",
    venueOrHost: 'Sports Championship Activation',
    category: 'Sports & Community',
    highlight: 'Official hydration & on-ground brand partnership celebrating women in competitive cricket.',
    imageKey: 'eventsUniversity',
  },
  {
    id: 3,
    code: '03',
    title: 'Healthcare Expo',
    venueOrHost: 'Medical & Wellness Trade Show',
    category: 'Expos & Trade Fairs',
    highlight: 'Health-aligned brand positioning, stall branding, and institutional networking.',
    imageKey: 'eventsGovernor',
  },
  {
    id: 4,
    code: '04',
    title: 'IEEEP Fair Expo',
    venueOrHost: 'Engineering & Industrial Exhibition',
    category: 'Expos & Trade Fairs',
    highlight: 'B2B corporate outreach, custom stall execution, and industry partnership development.',
    imageKey: 'eventsGovernor',
  },
  {
    id: 5,
    code: '05',
    title: 'Book Fair',
    venueOrHost: 'Cultural & Literary Festival',
    category: 'Expos & Trade Fairs',
    highlight: 'Public audience engagement, experiential promotional setup, and community presence.',
    imageKey: 'eventsUniversity',
  },
  {
    id: 6,
    code: '06',
    title: 'IBA TechBaithak',
    venueOrHost: 'Institute of Business Administration (IBA)',
    category: 'University & Youth',
    highlight: 'Strategic campus partnership connecting with technology leaders, founders, and students.',
    imageKey: 'eventsUniversity',
  },
  {
    id: 7,
    code: '07',
    title: 'She Rides — IQRA University',
    venueOrHost: 'IQRA University',
    category: 'University & Youth',
    highlight: 'Women empowerment & mobility initiative activation resonating strongly with youth culture.',
    imageKey: 'eventsUniversity',
  },
  {
    id: 8,
    code: '08',
    title: 'Ziauddin University Bakesale',
    venueOrHost: 'Ziauddin University',
    category: 'University & Youth',
    highlight: 'Lively campus collaboration, student engagement, and refreshing product sampling.',
    imageKey: 'eventsUniversity',
  },
  {
    id: 9,
    code: '09',
    title: 'Pakistan–South Africa Economic Council Event',
    venueOrHost: 'Governor House, Karachi',
    category: 'Governor House & Diplomatic',
    highlight: 'Prestigious bilateral diplomatic & trade council hospitality and brand representation at Governor House.',
    imageKey: 'eventsGovernor',
  },
  {
    id: 10,
    code: '10',
    title: 'VFAT Blood Donation Drive',
    venueOrHost: 'Governor House, Karachi',
    category: 'Governor House & Diplomatic',
    highlight: 'Purpose-driven civic welfare partnership and on-ground donor hydration support at Governor House.',
    imageKey: 'eventsGovernor',
  },
  {
    id: 11,
    code: '11',
    title: 'IQRA University AKS PhotoWalk',
    venueOrHost: 'IQRA University',
    category: 'University & Youth',
    highlight: 'Creative visual arts & photography community partnership and experiential branding.',
    imageKey: 'eventsUniversity',
  },
  {
    id: 12,
    code: '12',
    title: 'IQRA University Spectrum 2.0',
    venueOrHost: 'IQRA University',
    category: 'University & Youth',
    highlight: 'Flagship multi-disciplinary university festival sponsorship, backdrops, and youth activation.',
    imageKey: 'eventsUniversity',
  },
  {
    id: 13,
    code: '13',
    title: 'Greenwich University 25th Convocation',
    venueOrHost: 'Governor House, Karachi',
    category: 'Governor House & Diplomatic',
    highlight: 'Milestone silver-jubilee academic convocation partnership hosted at Governor House.',
    imageKey: 'eventsGovernor',
  },
];

export const EVENT_EXECUTION = {
  intro:
    'I manage the event lifecycle, from identifying opportunities and developing partnerships to planning, coordination and on-ground execution.',
  keyAreas: [
    'Event opportunity identification and partnership development.',
    'Client and stakeholder communication.',
    'Event proposals and management coordination.',
    'Budget and event requirement discussions.',
    'Event branding, stalls, backdrops and promotional materials.',
    'Creative team and logistics coordination.',
    'On-ground event supervision and execution.',
    'Post-event follow-ups and coordination.',
  ],
};

export const SKILLS_CONTENT = {
  professional: [
    'Brand Management',
    'Marketing Strategy',
    'Digital Marketing',
    'Social Media Management',
    'Event Management',
    'Brand Positioning',
    'Marketing Communications',
    'Campaign Management',
    'Partnership Development',
    'Business Coordination',
    'Administrative Operations',
  ],
  creative: [
    'Creative Concept Development',
    'Advertising Ideas',
    'Content Planning',
    'Visual Content Strategy',
    'Brand Storytelling',
    'Creative Direction',
  ],
};

export const EDUCATION_CERTIFICATIONS = [
  {
    code: '01',
    title: 'Academic Qualifications',
    category: 'Formal Education',
    description: 'Foundational academic studies supporting business communication, management, and analytical thinking.',
  },
  {
    code: '02',
    title: 'Professional Certifications',
    category: 'Industry Credentials',
    description: 'Recognized credentials in brand management, strategic marketing, and corporate coordination.',
  },
  {
    code: '03',
    title: 'Digital Marketing Training',
    category: 'Digital Ecosystem',
    description: 'Comprehensive training across social media growth, content funnels, campaign analytics, and audience targeting.',
  },
  {
    code: '04',
    title: 'Google Ads Learning',
    category: 'Paid Search & Display',
    description: 'Practical study of search intent, paid campaign structuring, ad copy optimization, and ROI tracking.',
  },
  {
    code: '05',
    title: 'Workshops & Professional Development',
    category: 'Continuous Growth',
    description: 'Ongoing participation in leadership seminars, industry expos, and modern brand communication workshops.',
  },
];

export const BEYOND_WORK_CONTENT = {
  intro:
    'A glimpse into my interests, creativity and experiences beyond my professional journey.',
  interests: [
    {
      title: 'Motorcycle Riding',
      tag: 'Freedom & Focus',
      detail: 'Embracing confidence, balance, and the open coastal roads — bringing fearless energy to life and leadership.',
      imageKey: 'beyondMotorcycle' as ImageSlotKey,
    },
    {
      title: 'Exploring New Places',
      tag: 'Curiosity & Perspective',
      detail: 'Discovering new destinations, local cultures, and architectural spaces that spark fresh creative ideas.',
      imageKey: 'beyondMotorcycle' as ImageSlotKey,
    },
    {
      title: 'Personal Creativity',
      tag: 'Aesthetic Expression',
      detail: 'Experimenting with visual styling, moodboards, tactile crafts, and everyday design storytelling.',
      imageKey: 'beyondHenna' as ImageSlotKey,
    },
    {
      title: 'Makeup & Beauty',
      tag: 'Artistry & Detail',
      detail: 'Appreciating color harmony, refined editorial looks, and the confidence of polished personal presentation.',
      imageKey: 'beyondHenna' as ImageSlotKey,
    },
    {
      title: 'Henna Art',
      tag: 'Intricate Craft',
      detail: 'Creating delicate traditional and modern minimal henna motifs with patience, precision, and flow.',
      imageKey: 'beyondHenna' as ImageSlotKey,
    },
  ],
};

export interface ContactDetails {
  location: string;
  linkedin: string;
  email: string;
  whatsapp: string;
}

export const DEFAULT_CONTACT: ContactDetails = {
  location: 'Karachi, Pakistan',
  linkedin: 'To be added',
  email: 'To be added',
  whatsapp: 'To be added',
};
