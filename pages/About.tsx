import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const AboutPage: React.FC = () => {
    useEffect(() => {
    document.title = "About - Coreverse";
    const metaDescriptionTag = document.querySelector('meta[name="description"]');
    if (metaDescriptionTag) {
        metaDescriptionTag.setAttribute('content', 'Learn the story behind Coreverse, a curated journal for those who appreciate design, culture, and intentional living.');
    }
  }, []);

  return (
    <div className="relative isolate">
      {/* Optimized background: static image with Ken Burns effect */}
      <div className="fixed inset-0 z-[-1] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/1051075/pexels-photo-1051075.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2"
          alt="An open journal on a wooden table, representing storytelling and reflection."
          className="w-full h-full object-cover animate-kenburns"
          width="1920"
          height="1080"
        />
        {/* Overlay to make text more readable */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content is overlaid on top of the background in a readable container */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <motion.div 
            className="max-w-4xl mx-auto bg-[#F8F7F4]/80 dark:bg-stone-900/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 sm:p-16 border border-white/50 dark:border-stone-800"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="prose prose-stone lg:prose-lg dark:prose-invert max-w-none mx-auto leading-relaxed text-center">
             <h1 className="text-4xl sm:text-5xl font-bold !mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
                Our Story
            </h1>
            <p>
              Welcome to <strong>Coreverse</strong>, a curated space dedicated to the pursuit of beauty, meaning, and inspiration in the everyday. We believe that life is a collection of moments, and our mission is to explore the ones that feel transcendent—the 'aetherial' quality that can be found in a perfectly designed chair, a thoughtful piece of writing, a delicious meal, or a journey to an unknown place.
            </p>
            <p>
              Our name is inspired by the idea of something light, airy, and celestial. It reflects our approach to content: thoughtful, elegant, and designed to elevate your perspective. We delve into a diverse range of topics, from architectural wonders and minimalist lifestyle philosophies to culinary arts and sustainable travel. Each article is crafted with care, aiming to provide not just information, but also a sense of connection and wonder.
            </p>
            <p>
              Coreverse is more than just a blog; it's a community of curious minds and creative souls. It's for the reader who appreciates nuance, values craftsmanship, and seeks to live a more intentional life. Thank you for joining us on this journey. We hope you find something here that resonates with you.
            </p>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2796210158614348"
     crossorigin="anonymous"></script>

export default AboutPage;