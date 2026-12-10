import Image from 'next/image';
import { TIMELESS_FLAIR_CONTENT } from '../../infrastructure/testimonials.data';
import styles from './TimelessFlairSection.module.css';

export function TimelessFlairSection() {
  return (
    <section aria-label="Client Impression" className={styles.section}>
      <div className={styles.backgroundWrapper} aria-hidden="true">
        <Image
          src={TIMELESS_FLAIR_CONTENT.backgroundSrc}
          alt={TIMELESS_FLAIR_CONTENT.backgroundAlt}
          fill
          sizes="100vw"
          className={styles.backgroundImage}
        />
        <div className={styles.overlay} />
      </div>

      <div className={`container-editorial ${styles.content}`}>
        <h2 className={styles.heading} data-aos="fade-up">
          {TIMELESS_FLAIR_CONTENT.heading}
        </h2>
        <blockquote className={styles.quote} data-aos="fade-up" data-aos-delay="100">
          {TIMELESS_FLAIR_CONTENT.quote}
        </blockquote>
        <p className={styles.attribution} data-aos="fade-up" data-aos-delay="150">
          — {TIMELESS_FLAIR_CONTENT.attribution}
        </p>
      </div>
    </section>
  );
}
