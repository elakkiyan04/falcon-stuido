'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/shared/components/Button';
import { useBooking } from '@/features/booking';
import { useGallery } from '../hooks/useGallery';
import { CategoryFilter } from './CategoryFilter';
import { GalleryLightbox } from './GalleryLightbox';
import { GalleryPhotoCard } from './GalleryPhotoCard';
import styles from './GallerySection.module.css';

export function GallerySection() {
  const {
    categories,
    selectedCategory,
    selectCategory,
    filteredPhotos,
    lightboxIndex,
    activePhoto,
    openLightbox,
    closeLightbox,
    showPrev,
    showNext,
    onLightboxTouchStart,
    onLightboxTouchEnd,
  } = useGallery();
  const { openBooking } = useBooking();

  return (
    <section aria-labelledby="gallery-heading" className={styles.section}>
      <div className="container-editorial">
        <div className={styles.topAction}>
          <Link href="/" className={styles.backLink}>
            <ArrowLeft size={15} strokeWidth={1.4} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>

        <header className={styles.header}>
          <h1 id="gallery-heading" className={styles.heading}>
            OUR GALLERY
          </h1>
          <p className={styles.subheading}>
            A curated collection of weddings, engagements, portraits, and intimate milestones.
          </p>
        </header>

        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onSelect={selectCategory}
        />

        <div className={styles.masonry}>
          {filteredPhotos.map((photo, index) => (
            <GalleryPhotoCard
              key={`${selectedCategory}-${photo.id}`}
              photo={photo}
              index={index}
              onOpen={openLightbox}
            />
          ))}
        </div>

        <div className={styles.bottomCta}>
          <h2 className={styles.ctaHeading}>READY TO CAPTURE YOUR STORY?</h2>
          <Button onClick={() => openBooking()}>BOOK NOW</Button>
        </div>
      </div>

      <GalleryLightbox
        photo={activePhoto}
        currentIndex={lightboxIndex}
        totalCount={filteredPhotos.length}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
        onTouchStart={onLightboxTouchStart}
        onTouchEnd={onLightboxTouchEnd}
      />
    </section>
  );
}
