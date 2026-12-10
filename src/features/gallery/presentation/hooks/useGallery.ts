'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent } from 'react';
import { GALLERY_CATEGORIES, type GalleryCategory, type GalleryPhoto } from '../../domain/gallery.types';
import { GALLERY_PHOTOS } from '../../infrastructure/gallery.data';

const SWIPE_THRESHOLD_PX = 40;

export function useGallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const filteredPhotos = useMemo<ReadonlyArray<GalleryPhoto>>(() => {
    if (selectedCategory === 'All') {
      return GALLERY_PHOTOS;
    }
    return GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);
  }, [selectedCategory]);

  const selectCategory = useCallback((category: GalleryCategory) => {
    setSelectedCategory(category);
    setLightboxIndex(null);
  }, []);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const onLightboxTouchStart = useCallback((e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }, []);

  const onLightboxTouchEnd = useCallback(
    (e: TouchEvent<HTMLDivElement>) => {
      if (touchStartX.current === null) return;
      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
      const delta = touchStartX.current - endX;
      touchStartX.current = null;

      if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
        if (delta > 0) {
          showNext();
        } else {
          showPrev();
        }
      }
    },
    [showNext, showPrev]
  );

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return {
    categories: GALLERY_CATEGORIES,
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
  };
}
