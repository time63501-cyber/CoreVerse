import React, { useEffect } from 'react';

// Add UnicornStudio to the window object type for TypeScript
declare global {
  interface Window {
    UnicornStudio?: {
      isInitialized: boolean;
      init: () => void;
    };
  }
}

const FramerHeroEmbed: React.FC = () => {
  useEffect(() => {
    // The main script is loaded in index.html, but in a single-page app,
    // we should re-initialize when the component mounts to ensure the script
    // finds the new div element added to the DOM.
    if (window.UnicornStudio && typeof window.UnicornStudio.init === 'function') {
      window.UnicornStudio.init();
    }
  }, []);

  return (
    // Removed the aspect-ratio wrapper to allow this component to fill any container.
    // The background color provides a placeholder while the component loads.
    <div className="w-full h-full bg-stone-100">
      <div 
        data-us-project="Q9ELiiTwZWqhfUGhUn3e"
        // The script injects an iframe, so the container must be sized.
        // Using 100% width/height makes it fill the parent.
        style={{ width: '100%', height: '100%' }} 
      />
    </div>
  );
};

export default FramerHeroEmbed;