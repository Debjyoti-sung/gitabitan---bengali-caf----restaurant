import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  style?: React.CSSProperties;
  priority?: boolean;
  // Fix: Added optional animate prop to support external motion animations as used in Menu.tsx
  animate?: any;
}

const LazyImage: React.FC<LazyImageProps> = ({ 
  src, 
  alt, 
  className = "", 
  containerClassName = "", 
  style = {},
  priority = false,
  animate 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div 
      className={`relative overflow-hidden bg-[#0a0a0a] ${containerClassName}`} 
      style={style}
    >
      <AnimatePresence>
        {!isLoaded && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 z-10 shimmer-placeholder"
          />
        )}
      </AnimatePresence>
      
      {/* 
          Fix: Incorporate external animate prop while maintaining internal loading logic 
          to resolve the type error in Menu.tsx
      */}
      <motion.img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        initial={{ opacity: 0, scale: priority ? 1 : 1.05 }}
        animate={{ 
          opacity: isLoaded ? 1 : 0, 
          ...(isLoaded ? { scale: 1, ...animate } : { scale: priority ? 1 : 1.05 })
        }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover relative z-0 ${className}`}
      />
    </div>
  );
};

export default LazyImage;