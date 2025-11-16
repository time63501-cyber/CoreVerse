import React, { useState, useEffect, useCallback } from 'react';
import { posts } from '../data/articles';
import type { PostPreview } from '../types';

const featuredPosts: PostPreview[] = posts.slice(0, 3);

const HeroSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % featuredPosts.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + featuredPosts.length) % featuredPosts.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    return () => clearInterval(slideInterval);
  }, [nextSlide]);

  // Defer loading the large hero video until the browser is idle to avoid blocking initial paint.
  useEffect(() => {
    const setVideo = () => {
      try {
        if ((window as any).__coreverseHeroVideoSrc) return;
        (window as any).__coreverseHeroVideoSrc = 'https://videos.pexels.com/video-files/2099442/2099442-hd_1920_1080_30fps.mp4';
        // trigger a resize so the video element can pick up the new src if necessary
        window.dispatchEvent(new Event('resize'));
      } catch (e) {
        // ignore
      }
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      (window as any).requestIdleCallback(setVideo, { timeout: 2000 });
    } else {
      const t = setTimeout(setVideo, 2000);
      return () => clearTimeout(t);
    }
  }, []);

  const activePost = featuredPosts[currentIndex];

  return (
    <div className="relative w-full h-[60vh] md:h-[75vh] overflow-hidden group">
      {/* Video Background (deferred) */}
      {typeof window !== 'undefined' ? (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          className="absolute z-0 w-full h-full object-cover"
          src={(window as any).__coreverseHeroVideoSrc || undefined}
        />
      ) : null}
      <div className="absolute inset-0 bg-black/20 z-10"></div> {/* A slight overlay on the video itself */}


      {/* Background Images */}
      {featuredPosts.map((post, index) => (
        <div
          key={post.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out z-20 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
        >
          <img
            src={post.imageUrl}
            alt={`Featured: ${post.title}`}
            className="w-full h-full object-cover"
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={index === 0 ? 'high' : 'auto'}
            width="1920"
            height="1080"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
      ))}

      {/* Slide Content */}
      <div className="relative h-full flex items-center justify-center text-center text-white px-4 z-30">
        {featuredPosts.map((post, index) => (
          <div key={post.id} className={`absolute transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}>
            <div className="max-w-3xl">
                <span className="text-sm font-medium uppercase tracking-widest text-[var(--accent-color)] mb-2 block">{post.category}</span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 animate-fade-in-up">{post.title}</h1>
                <div className="flex items-center justify-center text-sm mb-6">
                    <img 
                        src={post.authorAvatar} 
                        alt={post.author} 
                        className="w-10 h-10 rounded-full mr-4 border-2 border-white/50"
                        width="40"
                        height="40"
                        loading="lazy"
                        decoding="async"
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
                <a href={`#/post/${activePost.id}`} className="mt-4 inline-block bg-white text-stone-900 font-bold py-3 px-8 rounded-full hover:bg-[var(--accent-color)] transition-colors duration-300 no-underline dark:bg-stone-100 dark:hover:bg-[var(--accent-color)] dark:hover:text-stone-900">
                    Read More
                </a>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        onClick={prevSlide} 
        aria-label="Previous slide"
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/20 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white z-40"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button 
        onClick={nextSlide} 
        aria-label="Next slide"
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/20 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-white z-40"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-40">
        {featuredPosts.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === currentIndex ? 'bg-white' : 'bg-white/50 hover:bg-white/75'}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
       <style>{`
          @keyframes fade-in-up {
              0% {
                  opacity: 0;
                  transform: translateY(20px);
              }
              100% {
                  opacity: 1;
                  transform: translateY(0);
              }
          }
          .animate-fade-in-up {
              animation: fade-in-up 0.8s ease-out forwards;
          }
      `}</style>
    </div>
  );
};

export default HeroSlider;