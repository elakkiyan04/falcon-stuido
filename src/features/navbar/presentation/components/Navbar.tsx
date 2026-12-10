'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/shared/components/Button';
import { useBooking } from '@/features/booking';
import { useNavbar } from '../hooks/useNavbar';
import styles from './Navbar.module.css';

export function Navbar() {
  const {
    navigation,
    studioName,
    mobileOpen,
    toggleMobile,
    closeMobile,
    isItemActive,
    pathname,
  } = useNavbar();
  const { openBooking } = useBooking();
  const prefersReducedMotion = useReducedMotion();

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    sectionId?: string
  ) => {
    closeMobile();

    if (pathname === '/' && sectionId) {
      const target = document.getElementById(sectionId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
        window.history.replaceState(null, '', href);
      }
    }
  };

  const isHome = pathname === '/';

  return (
    <header className={`${styles.header} ${isHome ? styles.headerOverlay : styles.headerStatic}`}>
      <div className={`container-editorial ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label={`${studioName} Home`}>
          {studioName.toUpperCase()}
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {navigation.map((item) => {
              const active = isItemActive(item.href, item.sectionId);
              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href, item.sectionId)}
                    className={`${styles.navLink} ${active ? styles.navLinkActive : ''}`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.rightActions}>
          <div className={styles.desktopCta}>
            <Button variant="compact" onClick={() => openBooking()}>
              BOOK NOW
            </Button>
          </div>

          <button
            type="button"
            className={styles.menuButton}
            onClick={toggleMobile}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X size={22} strokeWidth={1.4} aria-hidden="true" />
            ) : (
              <Menu size={22} strokeWidth={1.4} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className={styles.mobileDrawer}
            initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={`container-editorial ${styles.mobileInner}`}>
              <ul className={styles.mobileList}>
                {navigation.map((item) => {
                  const active = isItemActive(item.href, item.sectionId);
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href, item.sectionId)}
                        className={`${styles.mobileLink} ${active ? styles.navLinkActive : ''}`}
                        aria-current={active ? 'page' : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className={styles.mobileCta}>
                <Button
                  fullWidth
                  onClick={() => {
                    closeMobile();
                    openBooking();
                  }}
                >
                  BOOK NOW
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
