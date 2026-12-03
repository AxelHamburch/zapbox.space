import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const ThumbnailStrip = ({ images, currentIndex, onSelect }) => {
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      const selectedThumbnail = scrollContainerRef.current.children[currentIndex];
      if (selectedThumbnail) {
        selectedThumbnail.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }
    }
  }, [currentIndex]);

  return (
    <div className="w-full max-w-4xl mx-auto px-2 md:px-4 mt-2 md:mt-4">
      <div 
        ref={scrollContainerRef}
        className="flex gap-2 md:gap-4 overflow-x-auto pb-2 md:pb-4 scrollbar-hide snap-x px-[50%]"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {images.map((image, index) => (
          <motion.button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(index);
            }}
            className={`relative flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 md:w-24 md:h-24 rounded-xl overflow-hidden snap-center transition-all duration-300 border-2 ${
              currentIndex === index 
                ? 'border-[#F7931A] shadow-[0_0_15px_rgba(247,147,26,0.5)] scale-105 z-10' 
                : 'border-transparent opacity-60 hover:opacity-100 hover:scale-105 hover:border-white/20'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            aria-label={`View image ${index + 1}`}
          >
            <img 
              src={image} 
              alt={`Thumbnail ${index + 1}`} 
              className="w-full h-full max-w-full object-cover"
              loading="lazy"
            />
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default ThumbnailStrip;