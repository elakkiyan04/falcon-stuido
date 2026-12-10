export const GALLERY_CATEGORIES = [
  'All',
  'Bridal',
  'Haldi',
  'Wedding',
  'Engagement',
  'Couples',
  'Maternity',
  'Newborn',
  'Family',
  'Portrait',
  'Graduation',
  'Events',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, 'All'>;
  width: number;
  height: number;
}
