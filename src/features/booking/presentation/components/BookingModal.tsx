'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useBooking } from '../providers/BookingProvider';
import { BookingForm } from './BookingForm';
import styles from './BookingModal.module.css';

export function BookingModal() {
  const { isOpen, preselectedService, closeBooking } = useBooking();
  const prefersReducedMotion = useReducedMotion();
  const firstFieldRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      firstFieldRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeBooking();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, closeBooking]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeBooking();
            }
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-heading"
            className={styles.modal}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className={styles.closeButton}
              onClick={closeBooking}
              aria-label="Close booking form"
            >
              <X size={20} strokeWidth={1.4} aria-hidden="true" />
            </button>

            <header className={styles.header}>
              <h2 id="booking-modal-heading" className={styles.heading}>
                LET&apos;S CAPTURE YOUR STORY
              </h2>
              <p className={styles.subheading}>
                Share your session details with us. Our team will contact you by phone to discuss
                photography packages, pricing, availability, and booking confirmation.
              </p>
            </header>

            <BookingForm
              preselectedService={preselectedService}
              firstFieldRef={firstFieldRef}
              onClose={closeBooking}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
