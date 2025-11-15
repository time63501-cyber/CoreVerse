import React from 'react';
import { motion } from 'framer-motion';
import { posts } from '../data/articles';
import { ArrowUpIcon } from './icons/ArrowUpIcon';

const ReadNext: React.FC<{ currentPostId: number }> = ({ currentPostId }) => {
  const currentIndex = posts.findIndex(p => p.id === currentPostId);
  if (currentIndex === -1) return null;

  // Loop back to the first post if the current one is the last
  const nextIndex = (currentIndex + 1) % posts.length;
  const nextPost = posts[nextIndex];

  if (!nextPost) return null;

  return (
    <motion.section
      className="relative w-full h-[60vh] flex items-center justify-center text-white text-center overflow-hidden"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.2 }}
    >
      <div className="absolute inset-0 w-full h-full">
        <img
            src={nextPost.imageUrl}
            alt={nextPost.title}
            loading="lazy"
            decoding="async"
            width="1920"
            height="1080"
            className="w-full h-full object-cover transform scale-105"
        />
         <div className="absolute inset-0 bg-black/70"></div>
      </div>
     
      <motion.div
        className="relative z-10 p-4 max-w-3xl"
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
        }}
      >
        <p className="text-sm font-semibold uppercase tracking-widest text-stone-400 mb-4">Continue Your Journey</p>
        <a href={`#/post/${nextPost.id}`} className="no-underline text-white">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight hover:text-[var(--accent-color)] transition-colors duration-300" style={{ fontFamily: 'Playfair Display, serif' }}>
            {nextPost.title}
          </h2>
        </a>
        <p className="text-stone-300 mt-4 text-lg max-w-xl mx-auto line-clamp-2">
            {nextPost.excerpt}
        </p>
         <motion.a 
          href={`#/post/${nextPost.id}`} 
          className="mt-8 inline-flex items-center gap-3 bg-white text-stone-900 font-bold py-3 px-8 rounded-full hover:bg-[var(--accent-color)] transition-colors duration-300 no-underline dark:bg-stone-100 dark:hover:bg-[var(--accent-color)] dark:hover:text-stone-900 group"
          variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut', delay: 0.2 } },
          }}
        >
            Read Next Article
            <ArrowUpIcon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" style={{ transform: 'rotate(90deg)' }}/>
        </motion.a>
      </motion.div>
    </motion.section>
  );
};

export default ReadNext;