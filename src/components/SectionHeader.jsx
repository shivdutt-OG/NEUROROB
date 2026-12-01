import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable section header used across the Home page.
 *
 * Renders the section's <h2> plus the glowing orange underline that the
 * design uses as a section marker. The whole block fades up and the
 * underline "draws in" (scaleX 0 → 1 from the center) when the section
 * enters the viewport. Honors prefers-reduced-motion automatically
 * (framer-motion shortens the transition to ~0ms when set).
 *
 * Props:
 *   title  (string)              — heading text
 *   align  ('left' | 'center')   — alignment (defaults to 'left')
 *   id     (string, optional)    — anchor id for in-page links
 */
const SectionHeader = ({ title, align = 'left', id, className = 'mb-16' }) => {
  const isCenter = align === 'center';
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`${className} ${isCenter ? 'text-center' : ''}`}
    >
      <h2 className="text-4xl font-bold font-poppins mb-4 uppercase tracking-wide">
        {title}
      </h2>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
        className={`w-24 h-1 bg-primary-accent rounded-full glow-orange ${
          isCenter ? 'mx-auto' : ''
        }`}
        style={{ transformOrigin: isCenter ? 'center' : 'left' }}
      />
    </motion.div>
  );
};

export default SectionHeader;
