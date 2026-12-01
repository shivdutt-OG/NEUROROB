import React from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import ContactForm from './ContactForm';

const HelpModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm overflow-y-auto p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-4xl mx-auto my-auto"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-[110] text-gray-400 hover:text-primary-accent bg-card-bg/50 rounded-full p-2 transition-colors"
            >
              <X size={24} />
            </button>
            <div className="bg-primary-bg rounded-3xl overflow-hidden border border-border-color shadow-[0_0_30px_rgba(255,107,0,0.1)]">
              <div className="-my-12">
                <ContactForm />
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default HelpModal;
