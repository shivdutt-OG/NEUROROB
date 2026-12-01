import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';
import useStore from '../store/useStore';

// Per-type visual config. Keeping the style tokens inline (rather than
// duplicating a JS map) makes the markup easy to scan against the
// surrounding glass-panel design.
const iconForType = (type) => {
  if (type === 'error') return <XCircle className="w-5 h-5 text-red-400" />;
  if (type === 'info') return <Info className="w-5 h-5 text-blue-400" />;
  return <CheckCircle2 className="w-5 h-5 text-primary-accent" />;
};

const borderForType = (type) => {
  if (type === 'error') return 'border-red-500/40';
  if (type === 'info') return 'border-blue-500/40';
  return 'border-primary-accent/50';
};

const ToastContainer = () => {
  const toasts = useStore((state) => state.toasts);
  const removeToast = useStore((state) => state.removeToast);

  return (
    // Fixed to the top-right, above the navbar (z-40) and the cart
    // drawer. Stack grows downward; newest toast on top.
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed top-20 right-4 z-[100] flex flex-col gap-3 pointer-events-none"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, x: 80, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 80, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
            // pointer-events-auto on the toast itself so the close
            // button is clickable; the container stays non-blocking.
            className={`pointer-events-auto glass-panel border ${borderForType(
              toast.type,
            )} rounded-xl px-4 py-3 shadow-2xl min-w-[260px] max-w-sm flex items-center gap-3`}
          >
            {iconForType(toast.type)}
            <p className="flex-1 text-sm font-medium text-primary-text">
              {toast.message}
            </p>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-secondary-text hover:text-primary-text transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ToastContainer;
