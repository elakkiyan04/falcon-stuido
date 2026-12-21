import Image from 'next/image';
import { TIMELESS_FLAIR_CONTENT } from '../../infrastructure/testimonials.data';
import styles from './TimelessFlairSection.module.css';

export function TimelessFlairSection() {
  return (
    <section aria-labelledby="timeless-flair-heading" className={styles.section}>
      <div className={styles.backgroundWrapper} aria-hidden="true">
        <Image
          src={TIMELESS_FLAIR_CONTENT.backgroundSrc}
          alt={TIMELESS_FLAIR_CONTENT.backgroundAlt}
          fill
          quality={95}
          sizes="100vw"
          className={styles.backgroundImage}
        />
        <div className={styles.overlay} />
      </div>

      <div className={`container-editorial ${styles.contentGrid}`}>
        <div className={styles.imageSpacer} aria-hidden="true" />

        <div className={styles.textBlock}>
          <h2 id="timeless-flair-heading" className={styles.heading} data-aos="fade-up">
            {TIMELESS_FLAIR_CONTENT.heading}
          </h2>
          <p className={styles.description} data-aos="fade-up" data-aos-delay="100">
            {TIMELESS_FLAIR_CONTENT.description}
          </p>
        </div>
      </div>
    </section>
  );
}
