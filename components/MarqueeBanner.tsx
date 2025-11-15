import React from 'react';

interface MarqueeBannerProps {
  text: string;
}

const MarqueeBanner: React.FC<MarqueeBannerProps> = ({ text }) => {
  // A segment of text that is long enough for most screens.
  const marqueeSegment = new Array(5).fill(text).join(' • ');

  const MarqueeContent = () => (
    <span className="text-sm font-semibold uppercase tracking-widest mx-4">
      {marqueeSegment}
    </span>
  );

  return (
    <div className="relative flex overflow-x-hidden bg-stone-900 dark:bg-[var(--accent-color)] text-white dark:text-stone-900 py-3">
      {/* Render the content twice side-by-side to create the seamless loop effect with CSS animations */}
      <div className="animate-marquee whitespace-nowrap flex">
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </div>
  );
};

export default MarqueeBanner;
