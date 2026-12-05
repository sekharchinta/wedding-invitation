export type EventIconType = 'flower' | 'leaf' | 'rings' | 'celebration';

export interface StoryMilestone {
  label: string;
  title: string;
  description: string;
}

export interface WeddingEvent {
  id: string;
  name: string;
  subtitle?: string;
  date: string;
  startTime: string;
  endTime?: string;
  venue: string;
  description: string;
  icon: EventIconType;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface WeddingConfig {
  auspiciousInvocation?: string;
  couple: {
    groomHonorific?: string;
    groomName: string;
    brideHonorific?: string;
    brideName: string;
    groomParents?: string;
    brideParents?: string;
    brideOrigin?: string;
    tagline: string;
  };
  invitation: {
    /** ISO date (YYYY-MM-DD) used for countdown & metadata */
    date: string;
    /** 24-hour time (HH:mm) in the configured timezone */
    time: string;
    /** IANA timezone identifier, e.g. 'Asia/Kolkata' */
    timezone: string;
    displayDate: string;
    muhurthamTime: string;
    lagnamDetails: string;
    introductoryText: string;
    subheadingText: string;
    titleText: string;
    message: string;
    ctaText: string;
  };
  story: {
    enabled: boolean;
    eyebrow: string;
    heading: string;
    introduction: string;
    milestones: StoryMilestone[];
  };
  countdown: {
    eyebrow: string;
    heading: string;
    pastTitle: string;
    pastSubtitle: string;
  };
  events: WeddingEvent[];
  gallery: {
    /** Set to true once real venue, detail, or floral photographs are added */
    enabled: boolean;
    eyebrow: string;
    heading: string;
    decorativeSubheading: string;
    images: GalleryImage[];
  };
  venue: {
    name: string;
    address: string;
    cityStateCountry: string;
    landmark: string;
    dateTimeSummary: string;
    /** Provide a full Google Maps share URL when confirmed. Leave empty to generate a map query from address. */
    mapsUrl: string;
    isPlaceholder: boolean;
  };
  rsvp: {
    enabled: boolean;
    guestLimit: number;
    deadline: string;
  };
  closing: {
    message: string;
    compliments: string;
    signOff: string;
  };
  sharing: {
    siteUrl: string;
    whatsappIntro: string;
  };
}

/**
 * Centralized Wedding Configuration
 * ---------------------------------
 * Updated with the confirmed wedding invitation details for Jagadish & Padmini.
 */
export const weddingConfig: WeddingConfig = {
  auspiciousInvocation: 'Srirasthu  •  Subhamasthu  •  Avignamasthu',

  couple: {
    groomHonorific: 'Chi.',
    groomName: 'Jagadish',
    brideHonorific: 'Chi.La.Sow.',
    brideName: 'Padmini',
    groomParents: 'S/o Mr. Malladi Kanakaraju & Smt. Santha Kumari',
    brideParents: 'D/o. Sri Nagidi Bharatharaju & Smt. Chandrika',
    brideOrigin: 'Kakinada — Venkata Nagar',
    tagline: 'A celebration of love, family & forever',
  },

  invitation: {
    date: '2026-12-12',
    time: '20:26',
    timezone: 'Asia/Kolkata',
    displayDate: 'Saturday, 12 December 2026',
    muhurthamTime: 'Sumuhurtham at 8:26 PM',
    lagnamDetails: 'Uttarashada Nakshatra Yuktha Karkataka Lagnam',
    introductoryText: 'Mr. Malladi Kanakaraju & Smt. Santha Kumari',
    subheadingText: 'Solicit your gracious presence with family & friends on the auspicious occasion of the marriage of our youngest son',
    titleText: 'Wedding Invitation',
    message: 'Saturday, 12 December 2026 • Sumuhurtham at 8:26 PM',
    ctaText: 'Explore the Invitation',
  },

  story: {
    enabled: true,
    eyebrow: 'Blessings & Union',
    heading: 'Two Families, One Celebration',
    introduction:
      'Guided by the blessings of our elders and the warmth of our loved ones, we joyfully begin a new chapter together.',
    milestones: [
      {
        label: 'The Groom’s Family',
        title: 'Malladi Family',
        description:
          'Mr. Malladi Kanakaraju & Smt. Santha Kumari warmly welcome you to their residence in Antarvedi, Pallavapalem.',
      },
      {
        label: 'The Bride’s Family',
        title: 'Nagidi Family',
        description:
          'Sri Nagidi Bharatharaju & Smt. Chandrika of Venkata Nagar, Kakinada bless this sacred union.',
      },
      {
        label: 'Sacred Muhurtham',
        title: 'Forever Begins',
        description:
          'Saturday, 12 December 2026 at 8:26 PM — Uttarashada Nakshatra Yuktha Karkataka Lagnam.',
      },
    ],
  },

  countdown: {
    eyebrow: 'Counting the Moments',
    heading: 'Until the Sumuhurtham',
    pastTitle: 'Happy Married Life, Jagadish & Padmini!',
    pastSubtitle:
      'Heartfelt congratulations to the newlyweds — wishing you a lifetime of love, joy, and eternal blessings together.',
  },

  events: [
    {
      id: 'prewedding',
      name: 'Pre-Wedding Ceremony',
      subtitle: 'Morning Traditions',
      date: 'Friday, 11 December 2026',
      startTime: 'Morning',
      venue: 'At our residence, Antarvedi, Pallavapalem',
      description:
        'Auspicious morning rituals and family blessings welcoming the wedding celebrations.',
      icon: 'leaf',
    },
    {
      id: 'haldi',
      name: 'Haldi Event',
      subtitle: 'Sacred Turmeric Blessing',
      date: 'Friday, 11 December 2026',
      startTime: 'Morning (after Pre-Wedding Ceremony)',
      venue: 'At our residence, Antarvedi, Pallavapalem',
      description:
        'Golden turmeric, fragrant flowers, and joyful blessings shared with loved ones.',
      icon: 'flower',
    },
    {
      id: 'dinner',
      name: 'Wedding Dinner',
      subtitle: 'Festive Hospitality',
      date: 'Saturday, 12 December 2026',
      startTime: '6:00 PM onwards',
      venue: 'At our residence, Antarvedi, Pallavapalem',
      description:
        'Join our families for an evening of warm hospitality and traditional wedding feast prior to the ceremony.',
      icon: 'celebration',
    },
    {
      id: 'sumuhurtham',
      name: 'Sumuhurtham',
      subtitle: 'Vivaha Ceremony',
      date: 'Saturday, 12 December 2026',
      startTime: '8:26 PM (20:26 hrs)',
      venue: 'At our residence, Antarvedi, Pallavapalem',
      description:
        'Uttarashada Nakshatra Yuktha Karkataka Lagnam — sacred Vedic vows and eternal blessings.',
      icon: 'rings',
    },
  ],

  gallery: {
    enabled: false,
    eyebrow: 'A Day to Remember',
    heading: 'Tradition & Grace',
    decorativeSubheading:
      'Srirasthu, Subhamasthu, Avignamasthu — celebrating sacred Telugu heritage with timeless warmth.',
    images: [],
  },

  venue: {
    name: 'At Our Residence',
    address: 'Antarvedi, Pallavapalem',
    cityStateCountry: 'Konaseema District, Andhra Pradesh, India',
    landmark: 'Residence of Mr. Malladi Kanakaraju & Smt. Santha Kumari',
    dateTimeSummary: 'Saturday, 12 December 2026 • Dinner 6:00 PM • Sumuhurtham 8:26 PM',
    mapsUrl: 'https://maps.app.goo.gl/ihg3H558iM73BAQS6',
    isPlaceholder: false,
  },

  rsvp: {
    enabled: false,
    guestLimit: 6,
    deadline: '',
  },

  closing: {
    message: 'Your gracious presence will make our celebration truly memorable.',
    compliments: 'With best compliments from near & dear',
    signOff: 'Warm regards,',
  },

  sharing: {
    siteUrl: import.meta.env.VITE_PUBLIC_SITE_URL || '',
    whatsappIntro:
      'Mr. Malladi Kanakaraju & Smt. Santha Kumari warmly invite you to the wedding of Chi. Jagadish & Chi.La.Sow. Padmini on Saturday, 12 December 2026 (Sumuhurtham 8:26 PM) at Antarvedi, Pallavapalem:',
  },
};
