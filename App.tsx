import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import ReadingProgressBar from './components/ReadingProgressBar';
import ScrollToTopButton from './components/ScrollToTopButton'; // Import the new component
import { LoadingIcon } from './components/icons/LoadingIcon';

// Lazy load page components for code-splitting
const HomePage = lazy(() => import('./pages/Home'));
const ArticlesPage = lazy(() => import('./pages/Articles'));
const NewsPage = lazy(() => import('./pages/News'));
const AboutPage = lazy(() => import('./pages/About'));
const SupportPage = lazy(() => import('./pages/Support')); // Renamed from ContactPage
const PostDetailPage = lazy(() => import('./pages/PostDetail'));

const PageLoader: React.FC = () => (
    <div className="flex justify-center items-center w-full min-h-[60vh]">
        <LoadingIcon className="w-12 h-12 text-[var(--accent-color)]" />
    </div>
);


const App: React.FC = () => {
  const [route, setRoute] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Get path from hash
  let path = route.substring(1) || '/';
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1);
  }

  const renderPage = (currentPath: string) => {
    if (currentPath.startsWith('/post/')) {
      const postIdStr = currentPath.substring('/post/'.length);
      const postId = parseInt(postIdStr, 10);
      if (!isNaN(postId)) {
        return <PostDetailPage postId={postId} />;
      }
    }

    if (currentPath.startsWith('/category/')) {
      const category = decodeURIComponent(currentPath.substring('/category/'.length));
      return <ArticlesPage initialCategory={category} />;
    }
    
    if (currentPath.startsWith('/news')) {
      return <NewsPage />;
    }

    if (currentPath === '/articles') {
      return <ArticlesPage />;
    }

    if (currentPath === '/about') {
      return <AboutPage />;
    }

    if (currentPath === '/support') { // Renamed from /contact
      return <SupportPage />;
    }

    // Default to home for '/' or any other unrecognized path
    return <HomePage />;
  };

  // Use a stable key for dynamic routes to ensure transition happens
  const animationKey = path.split('/')[1] || '/';
  
  const isPostPage = path.startsWith('/post/');


  return (
    <div className="bg-[#F8F7F4] dark:bg-stone-900 min-h-screen text-stone-800 dark:text-stone-200">
      {isPostPage && <ReadingProgressBar />}
      <Header currentRoute={route} />
      <main>
        <AnimatePresence mode="wait">
            <motion.div
                key={animationKey} // Unique key triggers animation on route change
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <Suspense fallback={<PageLoader />}>
                {renderPage(path)}
              </Suspense>
            </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default App;