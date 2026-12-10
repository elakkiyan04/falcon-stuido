'use client';

import { Accordion, type AccordionItem } from '@/shared/components/Accordion';
import { STUDIO_SERVICES } from '../../infrastructure/services.data';

export function ServicesAccordion() {
  const items: AccordionItem[] = STUDIO_SERVICES.map((service) => ({
    id: service.id,
    title: service.title,
    content: service.description,
  }));

  return (
    <div data-aos="fade-up">
      <Accordion items={items} titleVariant="uppercase" />
    </div>
  );
}
