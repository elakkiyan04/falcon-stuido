import type { StudioService } from '../domain/services.types';

export const STUDIO_SERVICES: ReadonlyArray<StudioService> = [
  {
    id: 'wedding-photography',
    title: 'Wedding Photography',
    description:
      'Editorial full-day and multi-day wedding coverage focused on candid emotion, architectural composition, and timeless film-inspired color.',
  },
  {
    id: 'engagement-couples',
    title: 'Engagement / Couples',
    description:
      'Relaxed golden-hour and destination couple sessions designed around natural movement, honest connection, and quiet storytelling.',
  },
  {
    id: 'maternity-newborn',
    title: 'Maternity / Newborn',
    description:
      'Intimate studio and in-home sessions celebrating motherhood and the earliest days with your newborn in soft, natural light.',
  },
  {
    id: 'extended-family',
    title: 'Extended Family',
    description:
      'Thoughtfully guided multi-generational gatherings capturing heirloom portraits alongside unscripted moments together.',
  },
  {
    id: 'family-photography',
    title: 'Family Photography',
    description:
      'Warm lifestyle sessions tailored to your family rhythm—unhurried, natural, and crafted to feel effortless.',
  },
  {
    id: 'portrait-photography',
    title: 'Portrait Photography',
    description:
      'Refined individual, editorial, and creative portraits shaped by sculpted light, minimal styling, and authentic expression.',
  },
  {
    id: 'event-photography',
    title: 'Event Photography',
    description:
      'Discreet documentary coverage for private celebrations, milestone evenings, and intimate cultural gatherings.',
  },
  {
    id: 'cinematic-videography',
    title: 'Cinematic Videography',
    description:
      'Atmospheric motion films woven with ambient sound, natural pacing, and editorial framing to complement your still gallery.',
  },
];
