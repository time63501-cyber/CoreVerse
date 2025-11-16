import React from 'react';

const SkeletonCard: React.FC = () => {
  return (
    <div className="group cursor-pointer flex flex-col bg-white dark:bg-stone-800/50 rounded-xl overflow-hidden h-full shadow-md p-0 animate-pulse">
      <div className="w-full h-48 bg-stone-200 dark:bg-stone-700" />
      <div className="p-6">
        <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-1/2 mb-3" />
        <div className="h-6 bg-stone-200 dark:bg-stone-700 rounded w-5/6 mb-2" />
        <div className="h-4 bg-stone-200 dark:bg-stone-700 rounded w-full mb-6" />
        <div className="flex items-center">
          <div className="w-9 h-9 rounded-full bg-stone-200 dark:bg-stone-700 mr-3" />
          <div className="flex-1">
            <div className="h-3 bg-stone-200 dark:bg-stone-700 rounded w-1/2 mb-2" />
            <div className="h-2 bg-stone-200 dark:bg-stone-700 rounded w-1/3" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
