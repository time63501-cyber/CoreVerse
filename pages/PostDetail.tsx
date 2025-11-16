import React, { useState, useEffect, lazy, Suspense } from 'react';
// FIX: Import `Variants` type from framer-motion to correctly type animation variants.
import { motion, Variants } from 'framer-motion';
import { posts, getPostById } from '../data/articles';
import type { Post } from '../types';
// import TTSPlayer from '../components/TTSPlayer';
import BlogPostCard from '../components/BlogPostCard';
import ShareButton from '../components/ShareButton';
import { LoadingIcon } from '../components/icons/LoadingIcon';
import AuthorBio from '../components/AuthorBio';
import ReadNext from '../components/ReadNext';

const CommentsSection = lazy(() => import('../components/CommentsSection'));

interface PostDetailPageProps {
  postId: number;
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


// A component to render markdown-like text to formatted elements
const ContentRenderer: React.FC<{ content: string }> = ({ content }) => {
  const blocks = content.split('\n\n');

  return (
    <div className="prose prose-stone lg:prose-lg dark:prose-invert max-w-none leading-relaxed">
      {blocks.map((block, index) => {
        // Handle Headings
        if (block.startsWith('## ')) {
          return <h2 key={index} className="text-3xl font-bold mt-12 mb-4">{block.substring(3)}</h2>;
        }

        // Handle Blockquotes
        if (block.startsWith('> ')) {
          return (
            <blockquote key={index} className="border-l-4 border-stone-300 dark:border-stone-600 pl-4 italic my-6">
              <p>{block.substring(2)}</p>
            </blockquote>
          );
        }

        // Handle Lists
        const listItems = block.split('\n');
        const isUnorderedList = listItems.every(item => item.startsWith('* '));
        const isOrderedList = listItems.every(item => /^\d+\.\s/.test(item));

        const renderTextWithBold = (text: string, keyPrefix: string) => {
            const parts = text.split(/(\*\*.*?\*\*)/g);
            return parts.map((part, i) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={`${keyPrefix}-${i}`}>{part.slice(2, -2)}</strong>;
              }
              return part;
            });
        };

        if (isUnorderedList) {
          return (
            <ul key={index} className="list-disc pl-5 mb-6 space-y-2">
              {listItems.map((item, i) => <li key={i}>{renderTextWithBold(item.substring(2), `ul-${index}-${i}`)}</li>)}
            </ul>
          );
        }

        if (isOrderedList) {
          return (
            <ol key={index} className="list-decimal pl-5 mb-6 space-y-2">
              {listItems.map((item, i) => <li key={i}>{renderTextWithBold(item.replace(/^\d+\.\s/, ''), `ol-${index}-${i}`)}</li>)}
            </ol>
          );
        }

        // Handle Paragraphs with bold text
        return (
          <p key={index} className="mb-6">
            {renderTextWithBold(block, `p-${index}`)}
          </p>
        );
      })}
    </div>
  );
};

const PostDetailPage: React.FC<PostDetailPageProps> = ({ postId }) => {
  const [post, setPost] = useState<Post | null | undefined>(undefined);

  useEffect(() => {
    const fetchPost = async () => {
      setPost(undefined); // Set to loading state
      const fetchedPost = await getPostById(postId);
      setPost(fetchedPost);

      // SEO Management
      const metaDescriptionTag = document.querySelector('meta[name="description"]');
      if (fetchedPost) {
        document.title = `${fetchedPost.title} - Coreverse`;
        if (metaDescriptionTag) metaDescriptionTag.setAttribute('content', fetchedPost.excerpt);
        // Open Graph & Twitter meta tags for better social sharing previews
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

          const url = `${window.location.origin}${window.location.pathname}#/post/${fetchedPost.id}`;
          // Use post image if available and valid, otherwise fallback to site logo for reliability
          const ogImage = fetchedPost.imageUrl && fetchedPost.imageUrl.startsWith('http') ? fetchedPost.imageUrl : '/images/logo-share.svg';
          
          setProp('og:title', fetchedPost.title);
          setProp('og:description', fetchedPost.excerpt);
          setProp('og:image', ogImage);
          setProp('og:image:width', '1200');
          setProp('og:image:height', '630');
          setProp('og:url', url);
          setProp('og:type', 'article');

          setMeta('twitter:card', 'summary_large_image');
          setMeta('twitter:title', fetchedPost.title);
          setMeta('twitter:description', fetchedPost.excerpt);
          setMeta('twitter:image', ogImage);

          // canonical
          let linkCanonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
          if (!linkCanonical) {
            linkCanonical = document.createElement('link');
            linkCanonical.setAttribute('rel', 'canonical');
            document.head.appendChild(linkCanonical);
          }
          linkCanonical.href = url;
        } catch (e) {
          // ignore errors setting meta tags
        }
        // Insert JSON-LD structured data for better indexing
        try {
          const ld = {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": fetchedPost.title,
            "image": [fetchedPost.imageUrl],
            "author": { "@type": "Person", "name": fetchedPost.author },
            "datePublished": fetchedPost.date,
            "publisher": { "@type": "Organization", "name": "Coreverse" },
            "description": fetchedPost.excerpt
          };
          let script = document.getElementById('coreverse-jsonld');
          if (script) script.remove();
          script = document.createElement('script');
          script.id = 'coreverse-jsonld';
          script.type = 'application/ld+json';
          script.text = JSON.stringify(ld);
          document.head.appendChild(script);
        } catch (e) {
          // ignore
        }
      } else {
        document.title = 'Post Not Found - Coreverse';
        if (metaDescriptionTag) metaDescriptionTag.setAttribute('content', 'The requested post could not be found.');
      }
    };

    fetchPost();
  }, [postId]);

  if (post === undefined) {
    return (
      <div className="flex justify-center items-center w-full min-h-[60vh]">
        <LoadingIcon className="w-12 h-12 text-[var(--accent-color)]" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-4xl font-bold dark:text-white">Post not found</h1>
        <p className="mt-4 text-stone-600 dark:text-stone-300">Sorry, we couldn't find the post you were looking for.</p>
        <a href="#/" className="mt-8 inline-block bg-stone-800 text-white dark:bg-stone-200 dark:text-stone-900 font-bold py-3 px-8 rounded-full hover:bg-stone-900 dark:hover:bg-white transition-colors duration-300 no-underline">
          Back to Home
        </a>
      </div>
    );
  }

  const relatedPosts = posts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 3);
  // const textToSpeak = `${post.title}. by ${post.author}. ${post.content}`;
  
  // Construct the full URL for sharing
  const shareUrl = `${window.location.origin}${window.location.pathname}#/post/${post.id}`;

  return (
    <article>
      {/* Post Header */}
      <header className="relative h-[50vh] md:h-[60vh] flex items-center justify-center text-center text-white overflow-hidden">
        <img 
          src={post.imageUrl} 
          alt={post.title}
          width="1920"
          height="1080"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 p-4">
          <a href={`#/category/${encodeURIComponent(post.category)}`} className="text-sm font-medium uppercase tracking-widest text-[var(--accent-color)] mb-2 block no-underline">{post.category}</a>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">{post.title}</h1>
          <div className="flex items-center justify-center text-sm mt-6">
            <img 
              src={post.authorAvatar} 
              alt={post.author} 
              loading="lazy"
              decoding="async"
              className="w-12 h-12 rounded-full mr-4 border-2 border-white/50"
              width="48"
              height="48"
            />
            <div>
              <span className="font-semibold">{post.author}</span>
              <div className="text-stone-300">
                <span>{post.date}</span>
                <span className="mx-2">&middot;</span>
                <span>{post.readTime} min read</span>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Post Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <motion.div 
          className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* <TTSPlayer textToSpeak={textToSpeak.replace(/##/g, '')} /> */}
          <ShareButton title={post.title} url={shareUrl} />
          <div id="article-content">
            <ContentRenderer content={post.content} />
          </div>
          <AuthorBio author={post.author} avatar={post.authorAvatar} />
          <Suspense fallback={<div className="flex justify-center py-8"><LoadingIcon className="w-8 h-8" /></div>}>
            <CommentsSection postId={post.id} />
          </Suspense>
        </motion.div>
      </div>

      {/* Related Posts Section */}
      {relatedPosts.length > 0 && (
        <motion.aside 
            className="bg-stone-50 dark:bg-black/20 border-t border-stone-200 dark:border-stone-800 py-16 sm:py-24"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.h2 variants={itemVariants} className="text-3xl font-bold text-center text-stone-900 dark:text-white mb-12">Read Next</motion.h2>
            <motion.div 
                className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto"
                variants={containerVariants}
            >
              {relatedPosts.map((relatedPost) => (
                <motion.div key={relatedPost.id} variants={itemVariants}>
                    <BlogPostCard post={relatedPost} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.aside>
      )}

      {/* Read Next Feature */}
      <ReadNext currentPostId={post.id} />
    </article>
  );
};

export default PostDetailPage;