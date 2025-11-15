import React from 'react';
import { SearchIcon } from './icons/SearchIcon';

interface SearchBarProps {
  onSearch: (term: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder }) => {
  return (
    <div className="relative">
      <input
        type="text"
        placeholder={placeholder || "Search..."}
        onChange={(e) => onSearch(e.target.value)}
        className="w-full pl-12 pr-4 py-3 border-2 border-stone-200 dark:border-stone-700 rounded-full bg-white/70 dark:bg-stone-800/70 dark:text-stone-200 dark:placeholder-stone-500 focus:ring-[var(--accent-color)] focus:border-[var(--accent-color)] transition-colors duration-300"
      />
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">
        <SearchIcon />
      </div>
    </div>
  );
};

export default React.memo(SearchBar);
