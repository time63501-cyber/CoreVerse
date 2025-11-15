// FIX: Implemented the TopicBubbles component for category filtering.
import React from 'react';

interface TopicBubblesProps {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

const TopicBubbles: React.FC<TopicBubblesProps> = ({ categories, selectedCategory, onSelectCategory }) => {
  const allCategories = ['All', ...categories];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
      {allCategories.map((category) => {
        const isSelected = (selectedCategory === category) || (category === 'All' && selectedCategory === null);
        const categoryValue = category === 'All' ? null : category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(categoryValue)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ${
              isSelected
                ? 'bg-stone-800 text-white dark:bg-stone-200 dark:text-stone-900'
                : 'bg-white/70 text-stone-600 hover:bg-stone-200 border border-stone-200 dark:bg-stone-800/70 dark:text-stone-300 dark:border-stone-700 dark:hover:bg-stone-700'
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
};

export default React.memo(TopicBubbles);