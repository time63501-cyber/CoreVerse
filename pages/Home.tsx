import React, { Suspense, lazy, useMemo, useEffect, useState } from 'react';
// FIX: Import `Variants` type from framer-motion to correctly type animation variants.
import { motion, Variants } from 'framer-motion';
// Lazy-load heavier components to reduce initial bundle size and speed up first paint.
const HeroSlider = lazy(() => import('../components/HeroSlider'));
const BlogPostCard = lazy(() => import('../components/BlogPostCard'));
const CategoryCard = lazy(() => import('../components/CategoryCard'));
const PurposeSection = lazy(() => import('../components/PurposeSection'));
const MarqueeBanner = lazy(() => import('../components/MarqueeBanner'));
import { posts } from '../data/articles';
import type { PostPreview } from '../types';
import SkeletonCard from '../components/SkeletonCard';
import SkeletonCategory from '../components/SkeletonCategory';

// FIX: Explicitly typed with `Variants` for consistency and correct type inference.
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// FIX: Explicitly typed with `Variants` to ensure `ease` property is correctly typed.
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
};

const HomePage: React.FC = () => {
    useEffect(() => {
    document.title = "Coreverse - A Space for the Curious";
    const metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (metaDescriptionTag) {
        metaDescriptionTag.setAttribute('content', "A minimalist and modern blog template focusing on high-end aesthetics, typography, and clean design for a premium reading experience.");
    }

      // Open Graph / Twitter metadata for the home page (improves share preview)
      try {
        const setMeta = (name: string, value: string) => {
          let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
          if (!el) el = document.createElement('meta') as HTMLMetaElement;
          el.setAttribute('name', name);
          el.setAttribute('content', value);
          if (!document.head.contains(el)) document.head.appendChild(el);
        };

        const setProp = (prop: string, value: string) => {
          let el = document.querySelector(`meta[property="${prop}"]`) as HTMLMetaElement | null;
          if (!el) el = document.createElement('meta') as HTMLMetaElement;
          el.setAttribute('property', prop);
          el.setAttribute('content', value);
          if (!document.head.contains(el)) document.head.appendChild(el);
        };

      const url = `${window.location.origin}${window.location.pathname}`;
      setProp('og:title', 'Coreverse — Thoughtful articles & daily news');
      setProp('og:description', 'Short reads on AI, productivity, finance, and practical living. Curated news in brief for busy readers.');
      setProp('og:image', '/images/logo-share.svg');
      setProp('og:image:width', '1200');
      setProp('og:image:height', '630');
      setProp('og:url', url);
        setMeta('twitter:card', 'summary_large_image');
        setMeta('twitter:title', 'Coreverse — Thoughtful articles & daily news');
        setMeta('twitter:description', 'Short reads on AI, productivity, finance, and practical living. Curated news in brief for busy readers.');
        setMeta('twitter:image', '/images/logo-share.svg');
      } catch (e) {
        // ignore
      }

    // Defer loading Google Ads library until browser is idle to avoid blocking initial render.
    const loadAds = () => {
      try {
        if ((window as any).adsbygoogle) return;
        const s = document.createElement('script');
        s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2796210158614348';
        s.async = true;
        s.crossOrigin = 'anonymous';
        document.body.appendChild(s);
      } catch (e) {
        // silent
      }
    };

    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(loadAds, { timeout: 2000 });
    } else {
      const t = setTimeout(loadAds, 2000);
      return () => clearTimeout(t);
    }
  }, []);

  // Track whether the user has started interacting via scrolling/touching.
  const [userScrolled, setUserScrolled] = useState(false);
  useEffect(() => {
    if (userScrolled) return;
    const markScrolled = () => {
      setUserScrolled(true);
    };

    window.addEventListener('scroll', markScrolled, { passive: true });
    window.addEventListener('wheel', markScrolled, { passive: true });
    window.addEventListener('touchstart', markScrolled, { passive: true });

    return () => {
      window.removeEventListener('scroll', markScrolled);
      window.removeEventListener('wheel', markScrolled);
      window.removeEventListener('touchstart', markScrolled);
    };
  }, [userScrolled]);
  // Select posts for different sections
  const popularPosts = useMemo(() => posts.filter(p => [2, 4, 6].includes(p.id)), []);
  // Show only the single most recent post on the home page as the "Latest Article"
  const latestPosts = useMemo(() => {
    if (!posts || posts.length === 0) return [] as PostPreview[];
    return [posts[posts.length - 1]] as PostPreview[]; // pick the last post as the newest
  }, []);

  // Aggregate category data
  const categories = useMemo(() => {
    const categoryMap = new Map<string, number>();
    posts.forEach(post => {
      categoryMap.set(post.category, (categoryMap.get(post.category) || 0) + 1);
    });

    // Manually assign representative images for a richer visual experience
    const categoryImages: { [key: string]: string } = {
      'Finance & Wealth': 'https://images.pexels.com/photos/210588/pexels-photo-210588.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
      'AI for Life': 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
      'Living & Self-Growth': 'https://images.pexels.com/photos/1556691/pexels-photo-1556691.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
      'Psychology & Mind': 'https://images.pexels.com/photos/3755440/pexels-photo-3755440.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
      'Technology & AI': 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
      'Stocks, Business & Economy': 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
    };

    return Array.from(categoryMap.entries()).map(([name, count]) => ({
      name,
      postCount: count,
      imageUrl: categoryImages[name] || posts.find(p => p.category === name)!.imageUrl,
    }));
  }, []);

  return (
    <div className="bg-gradient-to-b from-white to-[#F8F7F4] dark:from-black dark:to-stone-900">
      {/* Hero Slider Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="rounded-2xl overflow-hidden shadow-2xl dark:shadow-black/20">
          <Suspense fallback={<div className="h-[60vh] md:h-[75vh] bg-stone-100 dark:bg-stone-900 animate-pulse" />}> 
            <HeroSlider />
          </Suspense>
        </div>
      </div>
      
      {/* Educational Purpose Banner */}
      <div className="mt-12 sm:mt-16">
        <Suspense fallback={<div className="h-10 bg-stone-100 dark:bg-stone-900 rounded-full mx-auto w-full animate-pulse"/>}>
          <MarqueeBanner text="This website is completely for educational purposes" />
        </Suspense>
      </div>

      {/* News Teaser Section */}
      <section className="bg-gradient-to-r from-[var(--accent-color)]/10 to-transparent dark:from-[var(--accent-color)]/5 py-12 sm:py-14 mt-8 sm:mt-12 rounded-2xl container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white mb-4">Read Byte-Sized News Daily</h2>
          <p className="text-stone-600 dark:text-stone-300 mb-6 max-w-2xl mx-auto">Stay updated with curated daily news highlights across tech, finance, and culture. Fresh perspectives every morning.</p>
          <a href="#/news" className="inline-block bg-[var(--accent-color)] text-white font-semibold py-3 px-8 rounded-full hover:opacity-90 transition-opacity duration-300 no-underline">
            Explore Daily News →
          </a>
        </div>
      </section>

      {/* Popular Posts Section */}
      <motion.section 
        className="container mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12"
        initial="hidden"
        animate={userScrolled ? 'show' : 'hidden'}
        variants={containerVariants}
      >
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl font-bold text-center text-stone-900 dark:text-white mb-12">Popular Reads</motion.h2>
          <Suspense fallback={<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{Array.from({length:3}).map((_,i)=>(<SkeletonCard key={i}/>))}</div>}>
            <motion.div 
              className="grid gap-12 md:grid-cols-2 lg:grid-cols-3"
              variants={containerVariants}
            >
              {popularPosts.map((post) => (
                <motion.div key={post.id} variants={itemVariants}>
                  <BlogPostCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          </Suspense>
      </motion.section>

      {/* Categories Section */}
      <section className="bg-stone-50 dark:bg-black/20 py-16 sm:py-18 mt-8 sm:mt-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-stone-900 dark:text-white mb-12">Explore Topics</h2>
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8"
            initial="hidden"
            animate={userScrolled ? 'show' : 'hidden'}
            variants={containerVariants}
          >
            <Suspense fallback={<>{Array.from({length:6}).map((_,i)=>(<SkeletonCategory key={i}/>))}</>}>
              {categories.map((cat) => (
                <motion.div key={cat.name} variants={itemVariants}>
                  <CategoryCard name={cat.name} imageUrl={cat.imageUrl} postCount={cat.postCount} />
                </motion.div>
              ))}
            </Suspense>
          </motion.div>
        </div>
      </section>

      {/* Purpose Section (Learn Our Story) - moved after Topics */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12">
        <Suspense fallback={<div className="py-12"><div className="h-24 bg-stone-100 dark:bg-stone-900 rounded-xl animate-pulse"/></div>}>
          <PurposeSection />
        </Suspense>
      </div>

      {/* Latest Posts Section */}
      <motion.section 
        className="container mx-auto px-4 sm:px-6 lg:px-8 mt-8 sm:mt-12 pb-12 sm:pb-16"
        initial="hidden"
        animate={userScrolled ? 'show' : 'hidden'}
        variants={containerVariants}
      >
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl font-bold text-center text-stone-900 dark:text-white mb-12">Latest Articles</motion.h2>
          <Suspense fallback={<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{Array.from({length:3}).map((_,i)=>(<SkeletonCard key={i}/>))}</div>}>
            <motion.div 
              className="grid gap-12 md:grid-cols-2 lg:grid-cols-3"
              variants={containerVariants}
            >
              {latestPosts.map((post) => (
                <motion.div key={post.id} variants={itemVariants}>
                  <BlogPostCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          </Suspense>
      </motion.section>
    </div>
  );
};
export default HomePage;