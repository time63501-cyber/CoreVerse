import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const SupportPage: React.FC = () => {
  useEffect(() => {
    document.title = "Support - Coreverse";
    const metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (metaDescriptionTag) {
        metaDescriptionTag.setAttribute('content', "Get in touch or support the work behind Coreverse.");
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
        <h1 className="text-4xl md:text-5xl font-bold text-stone-900 dark:text-white">Support & Contact</h1>
        <p className="text-lg text-stone-600 dark:text-stone-300 mt-4">
          Have a question or want to support the project? Here's how.
        </p>
      </motion.div>

      {/* Support Section */}
      <motion.div 
        className="max-w-md mx-auto mt-12 bg-white/50 dark:bg-stone-800/20 p-8 sm:p-12 rounded-lg shadow-sm border border-stone-200 dark:border-stone-700 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.2 }}
      >
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-stone-800 dark:text-stone-200 !mb-4">Support My Work</h2>
            <p className="text-stone-600 dark:text-stone-400 mb-6">
              Coreverse is a personal project fueled by passion. If you find it valuable, consider supporting its development.
            </p>
            <img 
              src="https://i.imgur.com/27r2k9A.png" // Dummy UPI QR code
              alt="UPI QR Code for donations"
              className="w-48 h-48 mx-auto rounded-lg border-4 border-white dark:border-stone-700 shadow-lg"
              width="192"
              height="192"
              loading="lazy"
            />
            <div className="mt-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">UPI ID</h3>
              <p className="text-lg text-stone-800 dark:text-stone-200 mt-1 font-mono tracking-wider bg-stone-100 dark:bg-stone-900/50 py-2 px-4 rounded-md inline-block">
                coreverse.demo@upi
              </p>
            </div>
             <div className="flex items-center justify-center my-6">
                <div className="flex-grow border-t border-stone-300 dark:border-stone-600"></div>
                <span className="flex-shrink mx-4 text-stone-500 dark:text-stone-400 text-sm">OR</span>
                <div className="flex-grow border-t border-stone-300 dark:border-stone-600"></div>
            </div>
            
            <div>
              <a
                href="#" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto bg-[#FFDD00] text-black font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors duration-300 no-underline shadow-md"
              >
                <img src="https://www.buymeacoffee.com/assets/img/guidelines/logo-mark-3.svg" alt="Buy Me a Coffee" className="w-6 h-6" />
                <span>Buy Me a Coffee</span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Contact Details Section */}
      <motion.div 
        className="max-w-md mx-auto mt-12 bg-white/50 dark:bg-stone-800/20 p-8 sm:p-12 rounded-lg shadow-sm border border-stone-200 dark:border-stone-700 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut', delay: 0.4 }}
      >
        <div className="space-y-6">
           <div>
            <h2 className="text-2xl font-bold text-stone-800 dark:text-stone-200 !mb-4">Get in Touch</h2>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">Name</h2>
            <p className="text-xl text-stone-800 dark:text-stone-200 mt-1">Goutham</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">Location</h2>
            <p className="text-xl text-stone-800 dark:text-stone-200 mt-1">Bangalore, India</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">Email</h2>
            <a 
              href="mailto:avvarugoutham46@gmail.com" 
              className="text-xl text-[var(--accent-color)] hover:underline mt-1 inline-block break-all"
            >
              avvarugoutham46@gmail.com
            </a>
          </div>
        </div>
      </motion.div>

    </div>
  );
};

<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2796210158614348"
     crossorigin="anonymous"></script>

export default SupportPage;