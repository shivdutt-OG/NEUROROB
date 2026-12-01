import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ShoppingCart, X, ZoomIn, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../store/useStore';

import { getImageUrl } from '../utils/getImageUrl';
import { getProductPriceLabel } from '../utils/pricing';
import PartsModal from './PartsModal';
import { Package } from 'lucide-react';

const ProductModal = ({ product, onClose }) => {
  const addToCart = useStore((state) => state.addToCart);
  const showToast = useStore((state) => state.showToast);
  
  const [isImageFullScreen, setIsImageFullScreen] = React.useState(false);

  const cart = useStore(state => state.cart);
  const cartItem = cart.find(item => item.id === product?.id);
  const qtyInCart = cartItem ? cartItem.qty : 0;

  const user = useStore(state => state.user);
  const isAuthenticated = useStore(state => state.isAuthenticated);
  const isNonCustomer = isAuthenticated && user && user.role !== 'customer';
  
  const [showPartsModal, setShowPartsModal] = React.useState(false);

  const handleAddToCart = () => {
    if (!product || isNonCustomer) return;
    addToCart(product);
    showToast(`${product.name} added to cart successfully`, 'success');
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isImageFullScreen) {
          setIsImageFullScreen(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, isImageFullScreen]);

  // Use body overflow to prevent background scrolling
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!product) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/75 backdrop-blur-sm cursor-pointer" 
          onClick={onClose}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#1A1A1A] rounded-2xl w-full max-w-[900px] max-h-[90vh] overflow-hidden shadow-2xl relative z-[1001] flex flex-col md:flex-row border border-gray-800"
        >
          <button 
            onClick={onClose} 
            className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-primary-accent text-white rounded-full transition-colors z-20 backdrop-blur-md"
          >
            <X size={20} />
          </button>
          
          {/* Left side: Image */}
          <div 
            className="w-full md:w-[45%] h-48 md:h-auto min-h-[200px] md:min-h-[300px] relative bg-[#111111] cursor-pointer group shrink-0"
            onClick={() => setIsImageFullScreen(true)}
          >
            <img src={getImageUrl(product.image_url)} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
              <div className="bg-black/60 text-whitep-3 rounded-full backdrop-blur-sm shadow-[0_0_15px_rgba(255,107,0,0.3)] border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-primary-accent group-hover:text-[#FF6B00]">
                <ZoomIn size={28} strokeWidth={2.5} />
              </div>
            </div>
            <span className="absolute top-4 left-4 bg-[#FF6B00] text-[10px] font-bold px-3 py-1 rounded text-white uppercase tracking-wider border border-white/10 z-10">
              {product.category}
            </span>
          </div>
          
          {/* Right side: Details */}
          <div className="w-full md:w-[55%] p-4 md:p-10 flex flex-col max-h-[90vh] overflow-y-auto custom-scrollbar">
            <h2 className="text-xl md:text-3xl font-bold mb-3 md:mb-4 text-white font-poppins shrink-0">{product.name}</h2>
            
            <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-4 md:mb-6 shrink-0">
              <div className="flex items-center bg-[#111111] px-4 py-2 rounded-xl border border-gray-800 shadow-inner">
                <span className="text-yellow-400 mr-2 text-lg">★</span>
                <span className="text-white font-bold">{product.rating}</span>
              </div>
              <span className={`text-sm font-bold px-4 py-2 rounded-xl uppercase tracking-wide ${product.stock > 0 ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>
            
            <div className="mb-4 md:mb-6 pb-4 md:pb-6 border-b border-gray-800/50 shrink-0">
              <p className="text-3xl md:text-4xl font-bold text-[#FF6B00] font-poppins drop-shadow-md">{getProductPriceLabel(product)}</p>
            </div>
            
            <div className="flex-1 mb-4 md:mb-6 overflow-y-auto custom-scrollbar pr-4 text-gray-300 min-h-[160px] shrink relative">
              <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap text-justify opacity-90">{product.description}</p>
            </div>
            
            {/* Included Parts Button */}
            {product.included_parts && product.included_parts.length > 0 && (
              <div className="mb-4 md:mb-6 pt-4 border-t border-gray-800/50 shrink-0">
                <button 
                  type="button"
                  onClick={(e) => { e.preventDefault(); setShowPartsModal(true); }}
                  className="w-full flex items-center justify-between text-sm sm:text-base text-[#FF6B00] bg-[#FF6B00]/10 hover:bg-[#FF6B00]/20 border border-[#FF6B00]/50 hover:border-[#FF6B00] rounded-xl px-4 py-3 font-poppins font-semibold shrink-0 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_15px_rgba(255,107,0,0.15)] hover:shadow-[0_0_20px_rgba(255,107,0,0.3)]"
                >
                  <div className="flex items-center gap-2 whitespace-nowrap truncate pr-2">
                    <Package className="w-5 h-5 text-[#FF6B00] animate-pulse" />
                    <span className="truncate font-bold">Buy Available Parts <span className="text-xs font-normal text-white/70 ml-1">(separate)</span></span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="bg-[#FF6B00] text-black px-2.5 py-0.5 rounded-lg text-xs font-bold">{product.included_parts.length}</span>
                  </div>
                </button>
              </div>
            )}
            
            <div className="mt-auto pt-4 border-t border-gray-800/50 shrink-0 flex justify-end">
              <button
                onClick={handleAddToCart}
                disabled={isNonCustomer}
                className={`w-full font-bold py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 text-lg uppercase tracking-wide ${isNonCustomer ? 'bg-[#2A2A2A] text-gray-500 cursor-not-allowed opacity-70' : 'bg-[#FF6B00] hover:bg-[#e66000] text-black shadow-[0_0_20px_rgba(255,107,0,0.3)] hover:shadow-[0_0_25px_rgba(255,107,0,0.5)]'}`}
              >
                <ShoppingCart className="w-5 h-5" />
                {isNonCustomer ? 'Customers Only' : `Add to cart${qtyInCart > 0 ? ` (${qtyInCart})` : ''}`}
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {isImageFullScreen && (
        <div 
          className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/95 p-4 md:p-12 cursor-zoom-out backdrop-blur-md" 
          onClick={() => setIsImageFullScreen(false)}
        >
          <button 
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-primary-accent text-white rounded-full transition-colors z-[2010] backdrop-blur-md"
            onClick={(e) => {
              e.stopPropagation();
              setIsImageFullScreen(false);
            }}
          >
            <X size={24} />
          </button>
          <motion.img 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            src={getImageUrl(product.image_url)} 
            alt={product.name} 
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
            onClick={(e) => {
              e.stopPropagation();
              setIsImageFullScreen(false);
            }}
          />
        </div>
      )}
      {showPartsModal && <PartsModal product={product} onClose={() => setShowPartsModal(false)} />}
    </AnimatePresence>,
    document.body
  );
};

export default ProductModal;
