import React from 'react';
import { motion } from 'framer-motion';

const FramerEmbed: React.FC = () => {
  return (
    <div className="flex justify-center items-center my-12">
      <motion.div
        className="w-64 h-64 bg-gradient-to-br from-stone-200 to-stone-300 dark:from-stone-700 dark:to-stone-800 rounded-2xl shadow-lg flex items-center justify-center cursor-pointer"
        whileHover={{ scale: 1.05, rotate: 2 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        aria-label="Interactive element example"
      >
        <div className="text-center p-4">
            <p className="text-stone-800 dark:text-stone-200 font-bold text-lg">Interactive Element</p>
            <p className="text-stone-600 dark:text-stone-400 text-sm">Powered by Framer Motion</p>
        </div>
      </motion.div>
    </div>
  );
};

export default FramerEmbed;