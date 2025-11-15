import React from 'react';

const PurposeSection: React.FC = () => {
  return (
    <section className="text-center py-16 sm:py-20">
      <div className="max-w-3xl mx-auto">
        <h2 
          className="text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-4" 
          style={{ fontFamily: 'Playfair Display, serif' }}
        >
          A Space for the Curious.
        </h2>
        <p className="text-lg text-stone-600 dark:text-stone-300 mb-8 leading-relaxed">
          <strong>Coreverse</strong> is a curated journal for those who appreciate design, culture, and intentional living. We explore the transcendent moments that inspire a more beautiful and thoughtful life.
        </p>
        <a 
          href="#/about" 
          className="inline-block bg-stone-800 text-white dark:bg-stone-200 dark:text-stone-900 dark:hover:bg-white font-bold py-3 px-8 rounded-full hover:bg-stone-900 transition-colors duration-300 no-underline"
        >
          Learn Our Story
        </a>
      </div>
    </section>
  );
};

export default PurposeSection;