import React from 'react';
import type { PostPreview } from '../types';

interface BlogPostCardProps {
  post: PostPreview;
}

const BlogPostCard: React.FC<BlogPostCardProps> = ({ post }) => {
  // Provide image dimensions to prevent layout shift.
  const imageWidth = 800;
  const imageHeight = 600;
  const avatarSize = 36;

  return (
    <a 
      href={`#/post/${post.id}`} 
      className="group cursor-pointer flex flex-col no-underline bg-white dark:bg-stone-800/50 rounded-xl overflow-hidden h-full shadow-md dark:shadow-black/20
                 transition-all duration-300 ease-in-out 
                 hover:shadow-2xl hover:scale-[1.02] dark:hover:shadow-black/40"
    >
      <div className="overflow-hidden aspect-w-4 aspect-h-3">
        <img
          src={post.imageUrl}
          alt={post.title}
          loading="lazy"
          decoding="async"
          width={imageWidth}
          height={imageHeight}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-in-out"
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
          <span className="text-xs font-medium uppercase tracking-widest text-[var(--accent-color)]">{post.category}</span>
          <h3 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-2 mb-3 leading-snug">{post.title}</h3>
          <p className="text-stone-600 dark:text-stone-400 text-base leading-relaxed line-clamp-3">{post.excerpt}</p>
          
          <div className="flex-grow"></div>
          
           <div className="flex items-center text-sm mt-6 pt-4 border-t border-stone-200 dark:border-stone-700/50">
                {/* Use AuthorAvatar component (abstract image) */}
                <img
                  src={post.authorAvatar || '/images/avatar-abstract.svg'}
                  alt={post.author}
                  loading="lazy"
                  decoding="async"
                  width={avatarSize}
                  height={avatarSize}
                  className="w-9 h-9 rounded-full mr-3"
                />
                <div>
                    <span className="font-semibold text-stone-800 dark:text-stone-200">{post.author}</span>
                    <div className="text-stone-500 dark:text-stone-400 text-xs">
                        <span>{post.date}</span>
                        <span className="mx-1.5">&middot;</span>
                        <span>{post.readTime} min read</span>
                    </div>
                </div>
            </div>
      </div>
    </a>
  );
};

export default React.memo(BlogPostCard);