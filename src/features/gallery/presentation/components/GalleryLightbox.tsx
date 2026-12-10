'use client';

import { useEffect, useRef, type TouchEvent } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { GalleryPhoto } from '../../domain/gallery.types';
import styles from './GallerySection.module.css';

interface GalleryLightboxProps {
  photo: GalleryPhoto | null;
  currentIndex: number | null;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onTouchStart: (e: TouchEvent<HTMLDivElement>) => void;
  onTouchEnd: (e: TouchEvent<HTMLDivElement>) => void;
}

export function GalleryLightbox({
  photo,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
  onTouchStart,
  onTouchEnd,
}: GalleryLightboxProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (photo) {
      closeRef.current?.focus();
    }
  }, [photo]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen photograph preview: ${photo.alt}`}
          className={styles.lightboxBackdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            ref={closeRef}
            type="button"
            className={styles.lightboxClose}
            onClick={onClose}
            aria-label="Close fullscreen preview"
          >
            <X size={24} strokeWidth={1.3} aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
            onClick={onPrev}
            aria-label="Previous photograph"
          >
            <ChevronLeft size={30} strokeWidth={1.1} aria-hidden="true" />
          </button>

          <motion.div
            key={photo.id}
            className={styles.lightboxContent}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
          >
            <div className={styles.lightboxImageWrapper}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                quality={95}
                sizes="90vw"
                priority
                className={styles.lightboxImage}
              />
            </div>
            <div className={styles.lightboxCaption}>
              <span className={styles.lightboxCategory}>{photo.category}</span>
              {currentIndex !== null && (
                <span className={styles.lightboxCounter}>
                  {currentIndex + 1} / {totalCount}
                </span>
              )}
            </div>
          </motion.div>

          <button
            type="button"
            className={`${styles.lightboxNav} ${styles.lightboxNext}`}
            onClick={onNext}
            aria-label="Next photograph"
          >
            <ChevronRight size={30} strokeWidth={1.1} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
