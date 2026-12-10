export interface NavLinkItem {
  label: string;
  href: string;
  sectionId?: string;
}

export interface SiteConfig {
  studioName: string;
  tagline: string;
  description: string;
  whatsappNumber: string;
  websiteUrl: string;
  logos: {
    studio: string;
    developer: string;
  };
  navigation: NavLinkItem[];
  developer: {
    name: string;
    logo: string;
    websiteUrl: string;
  };
  socialLinks: ReadonlyArray<{
    label: string;
    href: string;
  }>;
}

export const siteConfig: SiteConfig = {
  studioName: 'Falcon Studio',
  tagline: 'Capturing Timeless Moments',
  description:
    'Falcon Studio is a luxury editorial photography studio specializing in weddings, engagements, maternity, family, portraits, events, and cinematic storytelling.',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || '94766005884'),
  websiteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://falconstudio.example').trim(),
  logos: {
    studio: '/logos/falcon-logo.svg',
    developer: '/logos/TRUVO_Logo.svg',
  },
  navigation: [
    { label: 'Home', href: '/#home', sectionId: 'home' },
    { label: 'About', href: '/#about', sectionId: 'about' },
    { label: 'Services', href: '/#services', sectionId: 'services' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'The Process', href: '/#process', sectionId: 'process' },
    { label: 'FAQ', href: '/#faq', sectionId: 'faq' },
  ],
  developer: {
    name: 'TRUVO',
    logo: '/logos/TRUVO_Logo.svg',
    websiteUrl: (process.env.NEXT_PUBLIC_DEVELOPER_URL ?? '').trim(),
  },
  socialLinks: [],
};
