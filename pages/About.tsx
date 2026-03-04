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
    <div className="min-h-screen relative">
      {/* Background with Ken Burns effect - fixed positioning */}
      <div className="fixed inset-0 z-0 overflow-hidden -z-10">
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
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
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
              Welcome to <strong>Coreverse</strong>, a thoughtful exploration of AI, productivity, personal finance, and practical living. We believe in the power of intentional living and making informed decisions that align with your values.
            </p>
            <p>
              Our mission is to provide short, actionable articles and curated insights that help you navigate the complexities of modern life—from understanding AI's impact on your daily work, to building sustainable financial habits, to cultivating habits that support your wellbeing.
            </p>
            <p>
              Each piece is crafted with care and grounded in research, aiming to provide not just information, but practical wisdom you can apply immediately. Coreverse is for curious minds who want to make better decisions, understand emerging technologies, and live more intentionally. Thank you for visiting.
            </p>
          </div>

        </motion.div>
      </div>
    </div>
  );
};
export default AboutPage;