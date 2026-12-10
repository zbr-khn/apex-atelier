export interface BusinessConfig {
  name: string;
  wordmark: string;
  tagline: string;
  description: string;
  location: {
    street: string;
    district: string;
    city: string;
    note: string;
  };
  contact: {
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappHref: string;
    bookingEndpointConfigured: boolean;
  };
  hours: {
    label: string;
    value: string;
  }[];
  socials: {
    label: string;
    href: string;
  }[];
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: 'Apex Atelier',
  wordmark: 'APEX ATELIER',
  tagline: 'Perfection. Engineered.',
  description:
    'Precision automotive detailing, multi-stage paint correction, and architectural surface protection for collector and performance vehicles.',
  location: {
    street: 'Industrial Design District, Bay 04',
    district: 'Al Quoz Sector',
    city: 'Configurable Studio Location',
    note: 'By private appointment only. Address & coordinates configurable in src/config/business.ts.',
  },
  contact: {
    email: 'concierge@apex-atelier.example',
    phoneDisplay: '+00 (000) 000-0000',
    phoneHref: 'tel:+00000000000',
    whatsappHref: 'https://wa.me/00000000000',
    bookingEndpointConfigured: false,
  },
  hours: [
    { label: 'Mon - Fri', value: '09:00 - 19:00' },
    { label: 'Saturday', value: '10:00 - 16:00' },
    { label: 'Sunday', value: 'Private Collection Drop-off' },
  ],
  socials: [
    { label: 'Instagram', href: '#contact' },
    { label: 'YouTube', href: '#contact' },
    { label: 'Journal', href: '#philosophy' },
  ],
};
