import React, { useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useTransform } from 'framer-motion';

// Wrap function for infinite loop
const wrap = (min, max, v) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const AutoScroller = ({ children, speed = 1, className = "" }) => {
  const [isHovered, setIsHovered] = useState(false);
  const trackRef = useRef(null);
  
  // Motion value for translation
  const x = useMotionValue(0);
  const isDragging = useRef(false);

  useAnimationFrame((t, delta) => {
    // We only auto-scroll if not hovered and not dragging
    if (!isHovered && !isDragging.current && trackRef.current) {
      const singleSetWidth = trackRef.current.scrollWidth / 3;
      if (singleSetWidth > 0) {
        let currentX = x.get();
        // Adjust speed by time delta for smooth movement regardless of framerate
        const timeMultiplier = delta > 100 ? 1 : (delta / 16.67);
        currentX -= speed * timeMultiplier;
        
        // Wrap logic
        if (currentX <= -singleSetWidth) {
          currentX += singleSetWidth;
        } else if (currentX > 0) {
          currentX -= singleSetWidth;
        }
        
        x.set(currentX);
      }
    }
  });

  const handleDragStart = () => {
    isDragging.current = true;
  };

  const handleDragEnd = () => {
    isDragging.current = false;
  };

  const handleDrag = () => {
    // Keep it wrapped while they drag so they never hit the end
    if (trackRef.current) {
      const singleSetWidth = trackRef.current.scrollWidth / 3;
      if (singleSetWidth > 0) {
        let currentX = x.get();
        if (currentX <= -singleSetWidth) {
          x.set(currentX + singleSetWidth);
        } else if (currentX > 0) {
          x.set(currentX - singleSetWidth);
        }
      }
    }
  };

  const handleWheel = (e) => {
    // Allow horizontal mouse wheel (or trackpad) to scroll it
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      if (trackRef.current) {
        const singleSetWidth = trackRef.current.scrollWidth / 3;
        let currentX = x.get();
        currentX -= e.deltaX; // scroll right means move track left
        
        // Wrap logic
        if (currentX <= -singleSetWidth) {
          currentX += singleSetWidth;
        } else if (currentX > 0) {
          currentX -= singleSetWidth;
        }
        
        x.set(currentX);
      }
    }
  };

  return (
    <div 
      className={`overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onWheel={handleWheel}
      style={{ 
        maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)', 
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)' 
      }}
    >
      <motion.div 
        className="flex w-max cursor-grab active:cursor-grabbing" 
        ref={trackRef}
        style={{ x }}
        drag="x"
        dragConstraints={{ left: -100000, right: 100000 }} // virtually infinite
        dragElastic={0}
        dragMomentum={true}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDrag={handleDrag}
        onUpdate={handleDrag} // Ensures wrap happens during momentum animation too!
      >
        <div className="flex shrink-0 items-stretch gap-8 pr-8 pointer-events-auto">
           {children}
        </div>
        <div className="flex shrink-0 items-stretch gap-8 pr-8 pointer-events-auto" aria-hidden="true">
           {children}
        </div>
        <div className="flex shrink-0 items-stretch gap-8 pr-8 pointer-events-auto" aria-hidden="true">
           {children}
        </div>
      </motion.div>
    </div>
  );
};

export default AutoScroller;
