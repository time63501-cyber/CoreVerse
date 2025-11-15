// FIX: Implemented the ArticlesPage component to display, filter, and search for blog posts.
import React, { useState, useMemo, useEffect } from 'react';
// FIX: Import `Variants` type from framer-motion to correctly type animation variants.
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { posts } from '../data/articles';
import BlogPostCard from '../components/BlogPostCard';
import SearchBar from '../components/SearchBar';
import TopicBubbles from '../components/TopicBubbles';

interface ArticlesPageProps {
  initialCategory?: string;
}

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

<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2796210158614348"
     crossorigin="anonymous"></script>


const ArticlesPage: React.FC<ArticlesPageProps> = ({ initialCategory }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory || null);

  useEffect(() => {
    const metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (selectedCategory) {
      document.title = `Category: ${selectedCategory} - Coreverse`;
       if (metaDescriptionTag) metaDescriptionTag.setAttribute('content', `Explore articles in the ${selectedCategory} category on Coreverse.`);
    } else {
      document.title = 'All Articles - Coreverse';
      if (metaDescriptionTag) metaDescriptionTag.setAttribute('content', 'Browse all articles on Coreverse. Explore stories about design, culture, lifestyle, and more.');
    }
  }, [selectedCategory]);

  const allCategories = useMemo(() => [...new Set(posts.map(p => p.category))], []);

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesCategory = selectedCategory ? post.category === selectedCategory : true;
      const matchesSearch = searchTerm 
        ? post.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.category.toLowerCase().includes(searchTerm.toLowerCase())
        : true;
      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-900 dark:text-white">Articles</h1>
        <p className="text-lg text-stone-600 dark:text-stone-300 mt-4">
          Explore stories about design, culture, lifestyle, and more. Use the search or filters to find what you're looking for.
        </p>
      </div>
      
      <div className="max-w-xl mx-auto mb-12">
        <SearchBar onSearch={setSearchTerm} placeholder="Search for articles..." />
      </div>

      <TopicBubbles 
        categories={allCategories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <AnimatePresence>
        {filteredPosts.length > 0 ? (
          <motion.div 
            className="grid gap-12 md:grid-cols-2 lg:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            key={selectedCategory} // Re-trigger animation when category changes
          >
            {filteredPosts.map((post) => (
              <motion.div key={post.id} variants={itemVariants}>
                <BlogPostCard post={post} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-2xl font-semibold text-stone-700 dark:text-stone-200">No articles found</h3>
            <p className="text-stone-500 dark:text-stone-400 mt-2">Try adjusting your search or filter.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ArticlesPage;
