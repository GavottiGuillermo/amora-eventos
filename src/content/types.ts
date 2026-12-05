import type { ImageMetadata } from 'astro';

export type ThemeName = 'editorial-fotografica' | 'editorial-creativa';
export type Visual = { image: ImageMetadata; alt: string; placeholder?: boolean };
export type Service = { title: string; description: string; placeholder?: boolean };
export type Project = {
  id: string;
  title: string;
  category?: string;
  description?: string;
  cover: Visual;
  photos: Visual[];
  confirmed: boolean;
};
export type Contact = {
  primary: 'instagram' | 'whatsapp';
  heading?: string;
  instagram?: string;
  whatsapp?: string;
  message?: string;
  email?: string;
  whatsappPending?: boolean;
};
export type SiteData = {
  brand: { name: string; tagline?: string; logo?: Visual; locale: string };
  seo: { title: string; description: string; siteUrl?: string; socialImage?: Visual };
  theme: ThemeName;
  hero: { eyebrow?: string; heading: string; description: string; visual: Visual };
  services: Service[];
  projects: Project[];
  about?: { heading: string; text: string; visual?: Visual; placeholder?: boolean };
  contact: Contact;
  features: { gallery: boolean; filters: boolean; testimonials: boolean };
  demo: boolean;
  pending: string[];
};
