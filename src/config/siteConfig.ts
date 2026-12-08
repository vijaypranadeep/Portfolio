export interface SiteConfig {
  brandName: string;
  tagline: string;
  email: string;
  phoneDisplay: string;
  whatsappUrl: string;
  availabilityStatus: string;
  availabilityDetail: string;
  locationLabel: string;
  socials: {
    instagram: string;
    linkedin: string;
  };
  contactEndpoint: string;
  mediaBaseUrl: string;
  heroMedia: {
    mp4Url: string;
    posterUrl: string;
  };
  fonts: {
    display: string;
    editorial: string;
    sans: string;
  };
}

/**
 * Centralized configuration for JAY.UNCUTS.
 * Update media URLs, contact endpoints, and social handles here.
 */
export const siteConfig: SiteConfig = {
  brandName: 'JAY.UNCUTS',
  tagline: 'Independent Video Editor & Motion Graphics Designer',
  email: 'vijaykota.creative@gmail.com',
  phoneDisplay: '+91 9391783477',
  whatsappUrl: 'https://wa.me/919391783477',
  availabilityStatus: 'Available for Select Projects',
  availabilityDetail: 'Booking Q1–Q2 Production Slots',
  locationLabel: 'Independent Studio — Remote Worldwide',
  socials: {
    instagram: 'https://www.instagram.com/jay.uncuts/',
    linkedin: '',
  },
  // Configure a Formspree, Resend proxy, or custom backend endpoint via VITE_CONTACT_ENDPOINT
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
  // Public Cloudflare R2 base URL via VITE_MEDIA_BASE_URL (empty falls back to local /videos/)
  mediaBaseUrl: (import.meta.env.VITE_MEDIA_BASE_URL ?? '').replace(/\/+$/, ''),
  heroMedia: {
    mp4Url: '/assets/hero-loop.mp4',
    posterUrl: '/assets/hero-cinema.png',
  },
  fonts: {
    display: 'Malinton',
    editorial: 'Apple Garamond',
    sans: 'Inter',
  },
};
