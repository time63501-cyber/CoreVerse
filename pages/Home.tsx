import React, { useMemo, useEffect } from 'react';
// FIX: Import `Variants` type from framer-motion to correctly type animation variants.
import { motion, Variants } from 'framer-motion';
import HeroSlider from '../components/HeroSlider';
import BlogPostCard from '../components/BlogPostCard';
import CategoryCard from '../components/CategoryCard';
import PurposeSection from '../components/PurposeSection';
import MarqueeBanner from '../components/MarqueeBanner';
import { posts } from '../data/articles';
import type { PostPreview } from '../types';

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
  }, []);
  // Select posts for different sections
  const popularPosts = useMemo(() => posts.filter(p => [2, 4, 6].includes(p.id)), []);
  const latestPosts = useMemo(() => posts.slice(3), []);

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
          <HeroSlider />
        </div>
      </div>
      
      {/* Educational Purpose Banner */}
      <div className="mt-12 sm:mt-16">
        <MarqueeBanner text="This website is completely for educational purposes" />
      </div>

      {/* Purpose Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <PurposeSection />
      </div>

      {/* Popular Posts Section */}
      <motion.section 
        className="container mx-auto px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl font-bold text-center text-stone-900 dark:text-white mb-12">Popular Reads</motion.h2>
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
      </motion.section>

      {/* Categories Section */}
      <section className="bg-stone-50 dark:bg-black/20 py-16 sm:py-20 mt-16 sm:mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-stone-900 dark:text-white mb-12">Explore Topics</h2>
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
          >
            {categories.map((cat) => (
              <motion.div key={cat.name} variants={itemVariants}>
                <CategoryCard name={cat.name} imageUrl={cat.imageUrl} postCount={cat.postCount} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <motion.section 
        className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-24 pb-12 sm:pb-16"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
      >
          <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl font-bold text-center text-stone-900 dark:text-white mb-12">Latest Articles</motion.h2>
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
      </motion.section>
    </div>
  );
};

<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2796210158614348"
     crossorigin="anonymous"></script>

export default HomePage;