import React, { useState } from 'react';
import { ShareIcon } from './icons/ShareIcon';

interface ShareButtonProps {
  title: string;
  url: string;
}

const ShareButton: React.FC<ShareButtonProps> = ({ title, url }) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: title,
      text: `Check out this article: ${title}`,
      url: url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback for browsers that don't support the Web Share API
      navigator.clipboard.writeText(url).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
      }).catch(err => {
        console.error('Failed to copy URL:', err);
      });
    }
  };

  return (
    <div className="flex justify-center my-6">
      <button
        onClick={handleShare}
        className="flex items-center justify-center px-6 py-2 border border-stone-300 dark:border-stone-600 text-stone-600 dark:text-stone-300 font-semibold rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-800 dark:hover:text-stone-100 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent-color)]"
      >
        {copied ? (
          'Link Copied!'
        ) : (
          <>
            <ShareIcon />
            Share
          </>
        )}
      </button>
    </div>
  );
};

export default ShareButton;
