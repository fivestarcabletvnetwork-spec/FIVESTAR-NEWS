import React from 'react';
import { CATEGORY_LABELS } from '../data/i18n';
import { CategoryId, Language } from '../types/news';

interface CategoryChipsProps {
  language: Language;
  selectedCategory: CategoryId;
  onSelectCategory: (cat: CategoryId) => void;
}

const CATEGORIES: CategoryId[] = ['all', 'gujarat', 'politics', 'agri', 'sports', 'business'];

export const CategoryChips: React.FC<CategoryChipsProps> = ({
  language,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <nav
      aria-label="News Categories"
      className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5"
    >
      {CATEGORIES.map((catId) => {
        const active = selectedCategory === catId;
        return (
          <button
            key={catId}
            type="button"
            aria-pressed={active}
            onClick={() => onSelectCategory(catId)}
            className={`shrink-0 inline-flex items-center px-3.5 py-2 min-h-[38px] rounded-full text-[13px] font-bold whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D71920] ${
              active
                ? 'bg-[#D71920] text-white'
                : 'bg-[#FFFFFF] dark:bg-[#1B1B1E] border border-[#E0E0E0] dark:border-[#38383E] text-[#222222] dark:text-[#F2F2F4] hover:bg-[#F7F7F8] dark:hover:bg-[#252529]'
            }`}
          >
            {CATEGORY_LABELS[catId][language]}
          </button>
        );
      })}
    </nav>
  );
};
