'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './HeroSection.module.css';

interface SliderControlsProps {
  onPrev: () => void;
  onNext: () => void;
}

export function SliderControls({ onPrev, onNext }: SliderControlsProps) {
  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous slide"
        className={`${styles.arrowButton} ${styles.arrowPrev}`}
      >
        <ChevronLeft size={28} strokeWidth={1.1} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next slide"
        className={`${styles.arrowButton} ${styles.arrowNext}`}
      >
        <ChevronRight size={28} strokeWidth={1.1} aria-hidden="true" />
      </button>
    </>
  );
}
