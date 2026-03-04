import React from 'react';
import AccentColorPicker from './AccentColorPicker';
// social links removed per requirement – kept only privacy link


const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F8F7F4] dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 mt-16 sm:mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-8">
          <p className="text-sm text-stone-500 dark:text-stone-400 text-center sm:text-left order-3 sm:order-1">
            &copy; {new Date().getFullYear()} Coreverse. All rights reserved.
          </p>
            <div className="flex items-center gap-5 text-stone-500 dark:text-stone-400 order-2">
              <a href="#/privacy" className="text-sm hover:text-stone-800 dark:hover:text-white">Privacy</a>
            </div>
          <div className="order-1 sm:order-3">
            <AccentColorPicker />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;