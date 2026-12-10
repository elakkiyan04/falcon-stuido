'use client';

import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { useReducedMotion } from 'framer-motion';
import { HERO_AUTOPLAY_INTERVAL_MS } from '../../infrastructure/hero.data';

const SWIPE_THRESHOLD_PX = 40;

export function useHeroSlider(totalSlides: number) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalSlides) {
        setActiveIndex(index);
      }
    },
    [totalSlides]
  );

  useEffect(() => {
    if (totalSlides <= 1 || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, HERO_AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [totalSlides, activeIndex, prefersReducedMotion]);

  const onTouchStart = useCallback((e: TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }, []);

  const onTouchEnd = useCallback(
    (e: TouchEvent<HTMLElement>) => {
      if (touchStartX.current === null) return;
      const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
      const delta = touchStartX.current - endX;
      touchStartX.current = null;

      if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
        if (delta > 0) {
          goToNext();
        } else {
          goToPrev();
        }
      }
    },
    [goToNext, goToPrev]
  );

  return {
    activeIndex,
    goToNext,
    goToPrev,
    goToSlide,
    onTouchStart,
    onTouchEnd,
  };
}
