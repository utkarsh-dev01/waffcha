/**
 * Editable business configuration for Waffcha — Boring Road, Patna.
 * Replace placeholder values below with official café details before launch.
 */
export const SITE_CONFIG = {
  brandName: 'Waffcha',
  tagline: 'Freshly made happiness. A little sweetness in every bite.',
  closingLine: "GOOD FOOD. GREAT MOOD. THAT'S WAFFCHA.",
  vegLabel: '100% VEG',
  vegDescription: '100% Vegetarian Waffle & Dessert Café',

  location: {
    title: 'Waffcha, Boring Road',
    addressLine: 'Boring Road, Patna, Bihar (Full street address placeholder)',
    cityLine: 'Boring Road, Patna, Bihar',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Boring+Road,+Patna,+Bihar',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Boring%20Road,%20Patna,%20Bihar&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },

  contact: {
    /** Display phone string shown in Visit Us and Footer */
    phoneDisplay: '+91 ••••• ••••• (Placeholder)',
    /** Optional tel: href (leave empty until official phone number is added) */
    phoneHref: '',
    /**
     * Digits-only international WhatsApp number, e.g. '919876543210'.
     * Leave empty while using placeholder contact info.
     */
    whatsappNumber: '',
    hoursDisplay: 'Daily · Hours Placeholder',
    hoursNote: 'Update exact opening & closing hours in src/config/siteConfig.ts',
  },

  social: {
    instagramHandle: '@waffcha (Placeholder)',
    instagramUrl: 'https://www.instagram.com/',
  },
} as const;

export function isWhatsAppConfigured(): boolean {
  return /^\d{10,15}$/.test(SITE_CONFIG.contact.whatsappNumber);
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (isWhatsAppConfigured()) {
    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
