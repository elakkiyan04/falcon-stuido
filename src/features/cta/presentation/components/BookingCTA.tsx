'use client';

import { Button } from '@/shared/components/Button';
import { useBooking } from '@/features/booking';
import styles from './BookingCTA.module.css';

export function BookingCTA() {
  const { openBooking } = useBooking();

  return (
    <section aria-labelledby="booking-cta-heading" className={styles.section}>
      <div className={`container-editorial ${styles.inner}`}>
        <h2 id="booking-cta-heading" className={styles.heading} data-aos="fade-up">
          READY TO MAKE MAGIC?
        </h2>
        <div className={styles.buttonWrapper} data-aos="fade-up" data-aos-delay="100">
          <Button onClick={() => openBooking()}>LET&apos;S DO THIS</Button>
        </div>
      </div>
    </section>
  );
}
