import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const ReadingProgressBar: React.FC = () => {
  // Limit reading progress to the article content only (avoid counting sidebars, related posts, or other sections)
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  useEffect(() => {
    // Match the `id` added to the Post page content wrapper
    const el = document.getElementById('article-content');
    if (el) setTargetElement(el);
  }, []);

  const { scrollYProgress } = useScroll({ target: targetElement, offset: ['start end', 'end start'] });
  
  // Use useSpring for a smoother animation
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 50,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-[var(--accent-color)] origin-[0%] z-[60]" // z-index higher than header
      style={{ scaleX }}
    />
  );
};

export default ReadingProgressBar;
