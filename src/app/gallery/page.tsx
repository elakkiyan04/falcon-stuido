import type { Metadata } from 'next';
import { siteConfig } from '@/config/site.config';
import { GallerySection } from '@/features/gallery';

export const metadata: Metadata = {
  title: 'Our Gallery',
  description: `Explore curated wedding, engagement, maternity, family, portrait, and event photography by ${siteConfig.studioName}.`,
};

export default function GalleryPage() {
  return (
    <main>
      <GallerySection />
    </main>
  );
}
