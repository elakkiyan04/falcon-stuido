import type { HeroSlide } from '../domain/hero.types';

export const HERO_SLIDES: ReadonlyArray<HeroSlide> = [
  {
    id: 'slide-1',
    src: '/images/hero/dekstop view/Elegant Woman Portrait with Open Space.png',
    mobileSrc: '/images/hero/mobile phone view/hero4.jpg',
    alt: 'Bride in magenta silk saree and emerald jewelry amidst lush forest greenery',
    desktopPosition: '26% 24%',
    tabletPosition: '26% 24%',
    mobilePosition: '57% 32%',
  },
  {
    id: 'slide-2',
    src: '/images/hero/dekstop view/Elegant portrait with soft bokeh.png',
    mobileSrc: '/images/hero/mobile phone view/hero5.JPG',
    alt: 'Smiling bride in black and silver sequined saree with emerald jewelry behind tropical foliage',
    desktopPosition: '24% 32%',
    tabletPosition: '24% 32%',
    mobilePosition: '52% 20%',
  },
  {
    id: 'slide-3',
    src: '/images/hero/dekstop view/V_S04513 copy.jpg',
    mobileSrc: '/images/hero/mobile phone view/slide-02.jpg',
    alt: 'Bridal portrait in maroon silk and traditional gold jewelry beside an illuminated mirror',
    desktopPosition: '35% 24%',
    tabletPosition: '32% 24%',
    mobilePosition: '35% 20%',
  },
];

export const HERO_AUTOPLAY_INTERVAL_MS = 6000;
