import type { HeroSlide } from '../domain/hero.types';

export const HERO_SLIDES: ReadonlyArray<HeroSlide> = [
  {
    id: 'slide-1',
    src: '/images/hero/slide-01.webp',
    alt: 'Seated bride in maroon and gold saree holding a brass bowl of red rose petals',
    desktopPosition: '35% 10%',
    mobilePosition: '35% 10%',
  },
  {
    id: 'slide-2',
    src: '/images/hero/slide-02.webp',
    alt: 'Bridal portrait in maroon silk and traditional gold jewelry beside an illuminated mirror',
    desktopPosition: '35% 20%',
    mobilePosition: '35% 18%',
  },
];

export const HERO_AUTOPLAY_INTERVAL_MS = 6000;
