import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const ContactPage: React.FC = () => {
  useEffect(() => {
    document.title = "Contact - Coreverse";
    const metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (metaDescriptionTag) {
        metaDescriptionTag.setAttribute('content', "Get in touch with Coreverse. We'd love to hear from you.");
    }
  }, []);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <motion.div 
        className="max-w-2xl mx-auto text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-stone-900 dark:text-white">Get in Touch</h1>
        <p className="text-lg text-stone-600 dark:text-stone-300 mt-4">
          Have a question or just want to say hello? Feel free to reach out.
        </p>
      </motion.div>

      <motion.div 
        className="max-w-md mx-auto mt-12 bg-white/50 dark:bg-stone-800/20 p-8 sm:p-12 rounded-lg shadow-sm border border-stone-200 dark:border-stone-700 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
      >
        <div className="space-y-6">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-4">Get in Touch</h2>
            <p className="text-stone-600 dark:text-stone-300 mb-4">
              We'd love to hear your thoughts, suggestions, or feedback. Drop us a line using the form or reach out directly.
            </p>
            <a 
              href="mailto:contact@coreverse.com" 
              className="inline-block bg-[var(--accent-color)] text-white font-semibold py-2 px-6 rounded-full hover:opacity-90 transition-opacity duration-300 no-underline"
            >
              Send Email
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ContactPage;