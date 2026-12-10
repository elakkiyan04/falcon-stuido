'use client';

import { useCallback, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site.config';

const SECTION_IDS = ['home', 'about', 'services', 'process', 'faq'] as const;

export function useNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(
    pathname === '/gallery' ? 'gallery' : 'home'
  );

  useEffect(() => {
    setMobileOpen(false);
    if (pathname === '/gallery') {
      setActiveSection('gallery');
      return;
    }

    setActiveSection('home');

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      let current = 'home';

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element) {
          const top = element.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= top) {
            current = id;
          }
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const toggleMobile = useCallback(() => {
    setMobileOpen((prev) => !prev);
  }, []);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const isItemActive = useCallback(
    (href: string, sectionId?: string) => {
      if (href === '/gallery') {
        return pathname === '/gallery';
      }
      if (pathname !== '/') {
        return false;
      }
      return sectionId === activeSection;
    },
    [pathname, activeSection]
  );

  return {
    navigation: siteConfig.navigation,
    studioName: siteConfig.studioName,
    mobileOpen,
    toggleMobile,
    closeMobile,
    isItemActive,
    pathname,
  };
}
