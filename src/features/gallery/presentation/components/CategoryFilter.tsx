'use client';

import type { GalleryCategory } from '../../domain/gallery.types';
import styles from './GallerySection.module.css';

interface CategoryFilterProps {
  categories: ReadonlyArray<GalleryCategory>;
  selected: GalleryCategory;
  onSelect: (category: GalleryCategory) => void;
}

export function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  return (
    <div className={styles.filterBar} role="tablist" aria-label="Filter gallery by category">
      {categories.map((category) => {
        const isActive = category === selected;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(category)}
            className={`${styles.filterButton} ${isActive ? styles.filterButtonActive : ''}`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
