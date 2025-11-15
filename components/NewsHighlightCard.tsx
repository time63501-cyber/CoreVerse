import React from 'react';
import type { NewsHighlight } from '../types';
import { ExternalLinkIcon } from './icons/ExternalLinkIcon';
import { CheckIcon } from './icons/CheckIcon';

interface NewsHighlightCardProps {
    highlight: NewsHighlight;
    isRead: boolean;
    onRead: () => void;
}

const NewsHighlightCard: React.FC<NewsHighlightCardProps> = ({ highlight, isRead, onRead }) => {
    const cardClasses = `bg-white dark:bg-stone-800/50 rounded-xl p-6 shadow-md dark:shadow-black/20 border border-stone-100 dark:border-stone-700/50 flex flex-col transition-opacity duration-300 ${isRead ? 'opacity-60' : 'opacity-100'}`;
    
    return (
        <div className={cardClasses}>
            <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                    {highlight.title}
                </h3>
                {isRead && <CheckIcon />}
            </div>
            <p className="text-stone-600 dark:text-stone-400 mt-3 mb-5 leading-relaxed flex-grow">
                {highlight.description}
            </p>
            <div className="flex justify-between items-center mt-auto pt-4 border-t border-stone-200 dark:border-stone-700/50">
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
        </div>
    );
};

export default React.memo(NewsHighlightCard);