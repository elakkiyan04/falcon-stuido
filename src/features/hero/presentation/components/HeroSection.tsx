'use client';

import type { CSSProperties } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '@/config/site.config';
import { Button } from '@/shared/components/Button';
import { useBooking } from '@/features/booking';
import { HERO_SLIDES } from '../../infrastructure/hero.data';
import { useHeroSlider } from '../hooks/useHeroSlider';
import { SliderControls } from './SliderControls';
import { SliderIndicators } from './SliderIndicators';
import styles from './HeroSection.module.css';

interface SlideCssVars extends CSSProperties {
  '--slide-pos-mobile': string;
  '--slide-pos-tablet': string;
  '--slide-pos-desktop': string;
}

export function HeroSection() {
  const { activeIndex, goToNext, goToPrev, goToSlide, onTouchStart, onTouchEnd } = useHeroSlider(
    HERO_SLIDES.length
  );
  const { openBooking } = useBooking();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-label="Falcon Studio featured photography"
      className={styles.hero}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className={styles.slidesContainer}>
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const posVars: SlideCssVars = {
            '--slide-pos-mobile': slide.mobilePosition,
            '--slide-pos-tablet': slide.tabletPosition,
            '--slide-pos-desktop': slide.desktopPosition,
          };

          return (
            <motion.div
              key={slide.id}
              className={styles.slide}
              initial={false}
              animate={{ opacity: isActive ? 1 : 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 1.0, ease: 'easeInOut' }}
              style={{ zIndex: isActive ? 2 : 1 }}
              aria-hidden={!isActive}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                loading={index === 0 ? undefined : 'eager'}
                quality={95}
                sizes="100vw"
                className={styles.slideImage}
                style={posVars}
              />
            </motion.div>
          );
        })}
        <div className={styles.overlay} aria-hidden="true" />
      </div>

      <SliderControls onPrev={goToPrev} onNext={goToNext} />

      <div className={`container-editorial ${styles.contentGrid}`}>
        <div className={styles.subjectSpacer} aria-hidden="true" />

        <div className={styles.content}>
          <h1 className={styles.title}>{siteConfig.studioName.toUpperCase()}</h1>
          <p className={styles.tagline}>{siteConfig.tagline}</p>
          <div className={styles.ctaWrapper}>
            <Button onClick={() => openBooking()}>BOOK NOW</Button>
          </div>
        </div>
      </div>

      <SliderIndicators
        count={HERO_SLIDES.length}
        activeIndex={activeIndex}
        onSelect={goToSlide}
      />
    </section>
  );
}
