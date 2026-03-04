import React, { useState, useMemo, useEffect } from 'react';
// FIX: Import `Variants` type from framer-motion to correctly type animation variants.
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Logo } from './icons/Logo';
import { posts } from '../data/articles';
import ThemeToggle from './ThemeToggle';

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  isActive: boolean;
}

const NavLink: React.FC<NavLinkProps> = React.memo(({ href, children, isActive }) => {
  return (
    <a href={href} className="relative text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-white transition-colors duration-300 no-underline py-2">
      <span className={isActive ? 'font-bold text-stone-900 dark:text-white' : ''}>{children}</span>
      {isActive && (
        <motion.span
          layoutId="underline"
          className="absolute left-0 bottom-0 block h-0.5 w-full bg-stone-900 dark:bg-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </a>
  );
});

interface HeaderProps {
    currentRoute: string;
}

const Header: React.FC<HeaderProps> = ({ currentRoute }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isArticlesHovered, setIsArticlesHovered] = useState(false);

  // Disable body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    // Cleanup on component unmount
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const categories = useMemo(() => [...new Set(posts.map(post => post.category))], []);
  
  const getIsActive = (href: string) => {
    if (href === '#/') return currentRoute === '#/' || currentRoute === '';
    return currentRoute.startsWith(href);
  };
    
  // temporarily hide news and support pages from the navigation
  const navLinks = [
    { href: '#/', label: 'Home' },
    { href: '#/articles', label: 'Articles' },
    // { href: '#/news', label: 'News' },
    { href: '#/about', label: 'About' },
    // { href: '#/support', label: 'Support' },
  ];

  // FIX: Explicitly typed with `Variants` to ensure `ease` property is correctly typed.
  const mobileMenuVariants: Variants = {
    hidden: { x: '100%' },
    visible: { x: 0, transition: { duration: 0.3, ease: 'easeInOut' } },
  };

  // FIX: Explicitly typed with `Variants` for consistency.
  const mobileLinkVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const headerBaseClasses = "sticky top-0 z-50 border-b border-stone-200 dark:border-stone-800";
  // The `backdrop-blur` property creates a containing block for fixed-position children,
  // which constrains the mobile menu. We remove it when the menu is open to allow the menu to be fullscreen.
  const headerDynamicClasses = isMenuOpen ? "bg-[#F8F7F4] dark:bg-stone-900" : "bg-[#F8F7F4]/80 dark:bg-stone-900/80 backdrop-blur-sm";


  return (
    <header className={`${headerBaseClasses} ${headerDynamicClasses}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-5">
          <a href="#/" className="flex items-center gap-3 text-2xl font-black tracking-tighter no-underline text-stone-900 dark:text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
            <Logo className="w-8 h-8" />
            <span>Coreverse</span>
          </a>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map(({ href, label }) => {
                const isActive = getIsActive(href);
                if (label === 'Articles') {
                    return (
                        <motion.div 
                            key={label}
                            className="relative"
                            onHoverStart={() => setIsArticlesHovered(true)}
                            onHoverEnd={() => setIsArticlesHovered(false)}
                        >
                            <NavLink href={href} isActive={isActive}>{label}</NavLink>
                            <AnimatePresence>
                                {isArticlesHovered && (
                                    <motion.div 
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 15 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white/80 dark:bg-stone-800/90 backdrop-blur-md rounded-md shadow-lg ring-1 ring-black/5 dark:ring-white/10"
                                    >
                                        <div className="py-1">
                                            {categories.map(category => (
                                                <a key={category} href={`#/category/${encodeURIComponent(category)}`} className="block px-4 py-2 text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 no-underline">
                                                    {category}
                                                </a>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    );
                }
                return <NavLink key={label} href={href} isActive={isActive}>{label}</NavLink>;
            })}
             <ThemeToggle />
          </nav>

          {/* Mobile Menu Button */}
          {/* The button needs a higher z-index than the menu panel, and must be positioned for it to work.
              Being a flex item with a z-index is sufficient to make it positioned. */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="focus:outline-none z-[60]">
                <svg className="w-6 h-6 text-stone-800 dark:text-stone-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
                </svg>
            </button>
          </div>
        </div>
      </div>
        
      {/* Mobile Menu */}
      <AnimatePresence>
      {isMenuOpen && (
          <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="fixed inset-0 bg-[#F8F7F4] dark:bg-stone-900 md:hidden z-50"
          >
              <motion.nav 
                className="flex flex-col items-center justify-center h-full"
                variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
              >
                  <div className="flex flex-col items-center space-y-8">
                      {navLinks.map(({ href, label }) => (
                           <motion.a 
                              key={label}
                              href={href} 
                              onClick={() => setIsMenuOpen(false)}
                              className="text-3xl text-stone-800 dark:text-stone-200"
                              variants={mobileLinkVariants}
                          >
                              {label}
                          </motion.a>
                      ))}
                  </div>
              </motion.nav>
          </motion.div>
      )}
      </AnimatePresence>
    </header>
  );
};

export default Header;