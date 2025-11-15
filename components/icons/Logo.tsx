import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    className={className}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Outer ring */}
    <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="16"/>
    {/* Inner ring */}
    <circle cx="50" cy="50" r="18" stroke="currentColor" strokeWidth="16"/>
  </svg>
);