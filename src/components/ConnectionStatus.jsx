import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ConnectionStatus = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const handleWakingUp = () => setShowBanner(true);
    const handleReady = () => setShowBanner(false);

    window.addEventListener('backend-waking-up', handleWakingUp);
    window.addEventListener('backend-ready', handleReady);

    return () => {
      window.removeEventListener('backend-waking-up', handleWakingUp);
      window.removeEventListener('backend-ready', handleReady);
    };
  }, []);

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          className="fixed top-0 left-0 right-0 z-[100] bg-primary-accent text-black font-bold text-center py-2 px-4 shadow-[0_0_20px_rgba(255,107,0,0.5)]"
        >
          Server is waking up, please wait a moment...
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ConnectionStatus;
