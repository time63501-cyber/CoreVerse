import React from 'react';
import { motion } from 'framer-motion';
import type { NewsHighlight } from '../types';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';
import { CheckIcon } from './icons/CheckIcon';

interface LatestNewsHighlightProps {
  highlight: NewsHighlight;
  isRead: boolean;
  onRead: () => void;
}

const LatestNewsHighlight: React.FC<LatestNewsHighlightProps> = ({ highlight, isRead, onRead }) => {
  const containerClasses = `mb-12 p-6 sm:p-8 bg-amber-50 dark:bg-stone-800/60 border-l-4 border-[var(--accent-color)] rounded-r-lg shadow-lg transition-opacity duration-300 ${isRead ? 'opacity-70' : ''}`;
  
  return (
    <motion.div
      className={containerClasses}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <h2 className="text-sm font-bold uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-3">
        Latest Update
      </h2>
      <div className="flex items-center gap-3 mb-3">
        <h3 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100">{highlight.title}</h3>
        {isRead && <CheckIcon />}
      </div>
      <p className="text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-2">{highlight.description}</p>
      
      <div className="flex justify-between items-center mt-5 pt-4 border-t border-stone-200 dark:border-stone-700/50">
        <span className="text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-stone-400">
            {highlight.readTime} min read
        </span>
        <a
          href={highlight.link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onRead}
          className="inline-flex items-center font-semibold text-[var(--accent-color)] hover:underline"
        >
          {highlight.linkText}
          <ExternalLinkIcon />
        </a>
      </div>
    </motion.div>
  );
};

export default React.memo(LatestNewsHighlight);