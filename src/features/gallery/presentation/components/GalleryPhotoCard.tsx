'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { GalleryPhoto } from '../../domain/gallery.types';
import styles from './GallerySection.module.css';

interface GalleryPhotoCardProps {
  photo: GalleryPhoto;
  index: number;
  onOpen: (index: number) => void;
}

const REVEAL_DURATION_S = 1.2;
const STAGGER_STEP_S = 0.15;
const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function GalleryPhotoCard({ photo, index, onOpen }: GalleryPhotoCardProps) {
  const figureRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(figureRef, {
    once: false,
    amount: 0.12,
  });

  const staggerDelay = (index % 3) * STAGGER_STEP_S;
  const shouldReveal = Boolean(prefersReducedMotion || isInView);

  return (
    <figure ref={figureRef} className={styles.masonryItem}>
      <button
        type="button"
        className={styles.imageButton}
        onClick={() => onOpen(index)}
        aria-label={`View ${photo.category} photograph: ${photo.alt}`}
      >
        <motion.div
          className={styles.imageScaleWrapper}
          initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.08 }}
          animate={{ scale: shouldReveal ? 1 : 1.08 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : isInView
                ? { duration: REVEAL_DURATION_S, delay: staggerDelay, ease: REVEAL_EASE }
                : { duration: 0, delay: 0 }
          }
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="lazy"
            quality={90}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={styles.masonryImage}
          />
        </motion.div>

        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            className={styles.curtain}
            initial={{ x: '0%' }}
            animate={{ x: isInView ? '100%' : '0%' }}
            transition={
              isInView
                ? { duration: REVEAL_DURATION_S, delay: staggerDelay, ease: REVEAL_EASE }
                : { duration: 0, delay: 0 }
            }
          />
        )}
      </button>
    </figure>
  );
}
