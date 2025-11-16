import React from 'react';

const SkeletonCategory: React.FC = () => {
  return (
    <div className="bg-white dark:bg-stone-800/50 rounded-xl overflow-hidden shadow-md p-4 flex items-center gap-4 animate-pulse">
      <div className="w-20 h-16 bg-stone-200 dark:bg-stone-700 rounded-md flex-shrink-0" />
      <div className="flex-1">
        <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-2/3 mb-2" />
        <div className="h-3 bg-stone-200 dark:bg-stone-700 rounded w-1/3" />
      </div>
    </div>
  );
};

export default SkeletonCategory;
