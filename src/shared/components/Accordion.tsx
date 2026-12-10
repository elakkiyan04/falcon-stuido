'use client';

import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import styles from './Accordion.module.css';

export interface AccordionItem {
  id: string;
  title: string;
  content: string;
}

interface AccordionProps {
  items: ReadonlyArray<AccordionItem>;
  defaultOpenId?: string | null;
  titleVariant?: 'uppercase' | 'editorial';
}

export function Accordion({
  items,
  defaultOpenId = null,
  titleVariant = 'uppercase',
}: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const baseId = useId();
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.accordion}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const buttonId = `${baseId}-btn-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className={styles.item}>
            <button
              id={buttonId}
              type="button"
              className={styles.trigger}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
            >
              <span
                className={
                  titleVariant === 'editorial' ? styles.titleEditorial : styles.titleUppercase
                }
              >
                {item.title}
              </span>
              <ChevronDown
                size={16}
                strokeWidth={1.3}
                aria-hidden="true"
                className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={
                    prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }
                  }
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className={styles.panelWrapper}
                >
                  <div className={styles.panelContent}>{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
