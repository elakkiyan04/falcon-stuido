import { Accordion, type AccordionItem } from '@/shared/components/Accordion';
import { FAQ_ITEMS } from '../../infrastructure/faq.data';
import styles from './FAQSection.module.css';

export function FAQSection() {
  const items: AccordionItem[] = FAQ_ITEMS.map((item) => ({
    id: item.id,
    title: item.question,
    content: item.answer,
  }));

  return (
    <section id="faq" aria-labelledby="faq-heading" className={styles.section}>
      <div className="container-editorial">
        <div className={styles.header} data-aos="fade-up">
          <h2 id="faq-heading" className={styles.heading}>
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        <div className={styles.accordionWrapper} data-aos="fade-up" data-aos-delay="100">
          <Accordion items={items} titleVariant="editorial" />
        </div>
      </div>
    </section>
  );
}
