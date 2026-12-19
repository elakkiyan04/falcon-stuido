import type { HeroSlide } from '../domain/hero.types';

export const HERO_SLIDES: ReadonlyArray<HeroSlide> = [
  {
    id: 'slide-1',
    src: '/images/hero/slide-01.jpg',
    alt: 'Seated bride in maroon and gold saree holding a brass bowl of red rose petals',
    desktopPosition: '34% 12%',
    tabletPosition: '30% 14%',
    mobilePosition: '34% 8%',
  },
  {
    id: 'slide-2',
    src: '/images/hero/slide-02.jpg',
    alt: 'Bridal portrait in maroon silk and traditional gold jewelry beside an illuminated mirror',
    desktopPosition: '35% 24%',
    tabletPosition: '32% 24%',
    mobilePosition: '35% 20%',
  },
];

export const HERO_AUTOPLAY_INTERVAL_MS = 6000;
