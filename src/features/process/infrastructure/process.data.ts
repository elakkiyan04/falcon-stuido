import type { ProcessStep } from '../domain/process.types';

export const PROCESS_INTRO =
  'Every great story deserves thoughtful preparation. From our first conversation to the final frame, our process keeps your experience calm, intentional, and deeply personal.';

export const PROCESS_STEPS: ReadonlyArray<ProcessStep> = [
  {
    number: '01',
    title: 'A DISCOVERY CALL',
    description:
      'Let us connect to discuss your vision, requirements, expectations, and photography preferences before planning begins.',
    imageSrc: '/images/process/process-01.webp',
    imageAlt: 'Bridal portrait in maroon silk and traditional gold jewelry beside an illuminated mirror',
    objectPosition: 'center 25%',
  },
  {
    number: '02',
    title: 'MOOD BOARD & STRATEGY',
    description:
      'Together we plan your photography style, locations, wardrobe palette, schedule, and creative direction.',
    imageSrc: '/images/process/process-02.webp',
    imageAlt: 'Serene bridal portrait with closed eyes holding a tropical leaf and adjusting gold jewelry',
    objectPosition: 'center 14%',
  },
  {
    number: '03',
    title: 'YOUR SPECIAL DAY IS HERE!',
    description:
      'Relax and be present while we capture your special moments professionally, discreetly, and creatively.',
    imageSrc: '/images/process/process-03.webp',
    imageAlt: 'Seated bride in maroon and gold saree holding a brass bowl of red rose petals',
    objectPosition: '35% 15%',
  },
];
