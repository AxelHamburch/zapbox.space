import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThumbnailStrip from './ThumbnailStrip';

const swipeConfidenceThreshold = 10000;
const swipePower = (offset, velocity) => {
  return Math.abs(offset) * velocity;
};

const GalleryModal = ({ isOpen, onClose, images, thumbs, currentIndex, setCurrentIndex, title }) => {
  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') handlePrevious();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentIndex]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-slate-950/95 backdrop-blur-md"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full h-full flex flex-col items-center justify-between p-2 sm:p-4 py-6 md:p-8"
            >
              {/* Top Bar */}
              <div className="w-full flex justify-between items-center px-2 md:px-8 z-50 mb-2 md:mb-4">
                  <div className="flex items-center gap-4">
                    {title && (
                      <h3 className="text-white text-base md:text-xl font-bold truncate max-w-[200px] md:max-w-none">
                        {title}
                      </h3>
                    )}
                    <div className="text-white/90 text-sm md:text-base font-medium bg-white/10 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-white/10 shadow-lg shrink-0">
                      {currentIndex + 1} / {images.length}
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="text-white hover:bg-white/20 rounded-full w-10 h-10 md:w-12 md:h-12 transition-transform hover:rotate-90 shrink-0"
                  >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                  </Button>
              </div>

              {/* Main Image Container */}
              <div className="flex-1 w-full max-w-7xl relative flex items-center justify-center min-h-0 overflow-hidden">
                  {/* Previous Button - Desktop */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => { e.stopPropagation(); handlePrevious(); }}
                    className="absolute left-2 md:left-4 z-40 text-white hover:bg-black/50 hover:text-[#F7931A] rounded-full w-12 h-12 md:w-16 md:h-16 hidden md:flex backdrop-blur-sm border border-white/5 transition-all hover:scale-110"
                  >
                    <ChevronLeft className="w-8 h-8" />
                  </Button>

                  {/* Next Button - Desktop */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => { e.stopPropagation(); handleNext(); }}
                    className="absolute right-2 md:right-4 z-40 text-white hover:bg-black/50 hover:text-[#F7931A] rounded-full w-12 h-12 md:w-16 md:h-16 hidden md:flex backdrop-blur-sm border border-white/5 transition-all hover:scale-110"
                  >
                    <ChevronRight className="w-8 h-8" />
                  </Button>

                  {/* Image Area */}
                  <div className="relative w-full h-full flex items-center justify-center overflow-hidden px-0 md:px-20">
                    <AnimatePresence mode="wait">
                        <motion.img
                          key={currentIndex}
                          src={images[currentIndex]}
                          alt={`${title || 'Gallery'} Image ${currentIndex + 1}`}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ type: "spring", stiffness: 300, damping: 25 }}
                          className="w-auto h-auto max-w-full max-h-full object-contain rounded-lg md:rounded-xl shadow-2xl shadow-black/80 drop-shadow-2xl select-none"
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={1}
                          onDragEnd={(e, { offset, velocity }) => {
                              const swipe = swipePower(offset.x, velocity.x);
                              if (swipe < -swipeConfidenceThreshold) {
                              handleNext();
                              } else if (swipe > swipeConfidenceThreshold) {
                              handlePrevious();
                              }
                          }}
                        />
                    </AnimatePresence>
                    
                    {/* Mobile Navigation Overlays (invisible tap zones) */}
                    <div className="absolute inset-y-0 left-0 w-1/4 z-30 md:hidden" onClick={(e) => { e.stopPropagation(); handlePrevious(); }} />
                    <div className="absolute inset-y-0 right-0 w-1/4 z-30 md:hidden" onClick={(e) => { e.stopPropagation(); handleNext(); }} />
                  </div>
              </div>

              {/* Thumbnails */}
              <div className="w-full z-50 h-auto mt-4 md:mt-6 flex-shrink-0">
                  <ThumbnailStrip 
                    images={thumbs ?? images} 
                    currentIndex={currentIndex} 
                    onSelect={setCurrentIndex} 
                  />
              </div>
            </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GalleryModal;