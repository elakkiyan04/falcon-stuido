'use client';

import Image from 'next/image';
import { Button } from '@/shared/components/Button';
import { useBooking } from '@/features/booking';
import { ServicesAccordion } from '@/features/services';
import { ABOUT_CONTENT } from '../../infrastructure/about.data';
import styles from './AboutServicesSection.module.css';

export function AboutServicesSection() {
  const { openBooking } = useBooking();

  return (
    <section id="about" aria-label="About Falcon Studio and Photography Services" className={styles.section}>
      <div className={`container-editorial ${styles.grid}`}>
        <div className={styles.imageColumn} data-aos="fade-right">
          <div className={styles.imageWrapper}>
            <Image
              src={ABOUT_CONTENT.imageSrc}
              alt={ABOUT_CONTENT.imageAlt}
              fill
              quality={95}
              sizes="(max-width: 900px) 100vw, 45vw"
              className={styles.image}
            />
          </div>
        </div>

        <div className={styles.contentColumn}>
          <div className={styles.intro} data-aos="fade-left">
            {ABOUT_CONTENT.paragraphs.map((text, idx) => (
              <p key={idx} className={styles.paragraph}>
                {text}
              </p>
            ))}
          </div>

          <div id="services" className={styles.servicesBlock}>
            <h2 className="sr-only">Photography Services</h2>
            <ServicesAccordion />
          </div>

          <div className={styles.ctaWrapper} data-aos="fade-up">
            <Button onClick={() => openBooking()}>BOOK NOW</Button>
          </div>
        </div>
      </div>

      {/* Subtle diagonal bottom transition matching reference layout */}
      <div className={styles.diagonalEdge} aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className={styles.diagonalSvg}>
          <polygon points="0,0 720,48 1440,0 1440,48 0,48" fill="transparent" />
          <polygon points="0,0 720,48 1440,0" fill="#302D1B" />
        </svg>
      </div>
    </section>
  );
}
