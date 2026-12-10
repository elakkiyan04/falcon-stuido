'use client';

import { useEffect, type ReactNode } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

interface AOSProviderProps {
  children: ReactNode;
}

export function AOSProvider({ children }: AOSProviderProps) {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 900,
      easing: 'ease-out-cubic',
      once: false,
      mirror: true,
      offset: 80,
      delay: 0,
      disable: prefersReducedMotion,
    });

    AOS.refresh();
  }, []);

  return <>{children}</>;
}
