'use client';

import styles from './HeroSection.module.css';

interface SliderIndicatorsProps {
  count: number;
  activeIndex: number;
  onSelect: (index: number) => void;
}

export function SliderIndicators({ count, activeIndex, onSelect }: SliderIndicatorsProps) {
  return (
    <div className={styles.indicators} role="tablist" aria-label="Hero slide selection">
      {Array.from({ length: count }).map((_, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Show slide ${index + 1} of ${count}`}
            onClick={() => onSelect(index)}
            className={`${styles.dot} ${isActive ? styles.dotActive : ''}`}
          />
        );
      })}
    </div>
  );
}
