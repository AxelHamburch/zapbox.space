import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Tooltip = ({ children, text }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="relative flex items-center justify-center w-full h-full"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={() => setIsVisible(false)}
    >
      <div className="cursor-pointer h-full w-full">
        {children}
      </div>
      
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute bottom-full left-[5vw] sm:left-1/2 -translate-x-[5%] sm:-translate-x-1/2 mb-3 z-50 w-[90vw] sm:w-64 max-w-[90vw] sm:max-w-[20rem]"
            style={{ pointerEvents: 'none' }}
          >
            <div className="bg-slate-900 text-slate-200 text-xs text-center p-3 rounded-lg shadow-xl border border-slate-700 leading-relaxed relative">
              {text}
              <div 
                className="absolute -bottom-[6px] left-[5%] sm:left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 border-r border-b border-slate-700 transform rotate-45" 
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Tooltip;