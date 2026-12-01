import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ShoppingCart, Heart, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../store/useStore';

import { getImageUrl } from '../utils/getImageUrl';
import { getProductPriceLabel } from '../utils/pricing';
import PartsModal from './PartsModal';
import { Package } from 'lucide-react';

const ProductCard = ({ product, onSelectProduct }) => {
  const addToCart = useStore((state) => state.addToCart);
  const toggleWishlist = useStore((state) => state.toggleWishlist);
  const wishlist = useStore((state) => state.wishlist);
  const showToast = useStore((state) => state.showToast);
  
  const cart = useStore(state => state.cart);
  const cartItem = cart.find(item => item.id === product.id);
  const qtyInCart = cartItem ? cartItem.qty : 0;

  const isWishlisted = wishlist.some(item => item.id === product.id);

  const user = useStore(state => state.user);
  const isAuthenticated = useStore(state => state.isAuthenticated);
  const isNonCustomer = isAuthenticated && user && user.role !== 'customer';
  const [showPartsModal, setShowPartsModal] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (isNonCustomer) return;
    addToCart(product);
    showToast(`${product.name} added to cart successfully`, 'success');
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -8 }}
        onClick={() => onSelectProduct && onSelectProduct(product)}
        className="bg-gradient-to-b from-[#1d1d1d] via-[#171717] to-[#121212] border border-border-color/80 rounded-2xl overflow-hidden group hover:border-primary-accent/80 hover:shadow-[0_18px_45px_rgba(0,0,0,0.28)] transition-all duration-300 relative flex flex-col h-full cursor-pointer"
      >
        <div className="relative h-40 sm:h-44 overflow-hidden bg-secondary-bg shrink-0">
          <motion.img
            src={getImageUrl(product.image_url)}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/55 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product);
            }}
            className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-200 z-10 ${isWishlisted ? 'bg-primary-accent/20 text-primary-accent shadow-[0_0_15px_rgba(255,122,0,0.35)]' : 'bg-black/25 text-white hover:bg-black/45'}`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-primary-accent' : ''}`} />
          </button>

          <span className="absolute top-3 left-3 bg-black/35 backdrop-blur-md text-[10px] font-bold px-2.5 py-1 rounded-full text-white uppercase tracking-[0.14em] border border-white/10">
            {product.category}
          </span>
        </div>

        <div className="p-4 sm:p-5 flex flex-col min-h-[300px]">
          <h3 className="font-bold text-lg mb-2 line-clamp-1 shrink-0 text-white">{product.name}</h3>
          
          <div className="flex-1 mb-4 min-h-0">
            <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap line-clamp-3">{product.description}</p>
          </div>

          <div className="flex items-center justify-between mt-auto shrink-0 mb-4 gap-3">
            <p className="text-primary-text font-bold text-xl font-poppins">{getProductPriceLabel(product)}</p>
            {product.rating > 0 && (
              <div className="flex items-center bg-secondary-bg/80 px-2.5 py-1 rounded-full border border-white/5">
                <span className="text-yellow-400 mr-1 text-sm">★</span>
                <span className="text-primary-text text-sm font-bold">{product.rating}</span>
              </div>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isNonCustomer}
            className={`w-full font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shrink-0 ${isNonCustomer ? 'bg-secondary-bg text-secondary-text cursor-not-allowed opacity-70' : 'bg-primary-accent hover:bg-hover-accent text-primary-bg glow-orange'}`}
          >
            <ShoppingCart className="w-4 h-4 shrink-0" />
            <span className="truncate">{isNonCustomer ? 'Customers Only' : `Add to cart${qtyInCart > 0 ? ` (${qtyInCart})` : ''}`}</span>
          </button>
          
          {/* Included Parts Button */}
          {product.included_parts && product.included_parts.length > 0 && (
            <div className="mt-3 pt-3 border-t border-border-color/50 shrink-0">
              <p className="text-[11px] uppercase tracking-wider text-secondary-text mb-2">Included kit parts</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {product.included_parts.slice(0, 2).map((part, index) => (
                  <span
                    key={part.id || `${part.name}-${index}`}
                    className="max-w-full truncate rounded-md border border-border-color/70 bg-secondary-bg/60 px-2 py-1 text-[11px] text-primary-text"
                  >
                    {part.name}
                  </span>
                ))}
                {product.included_parts.length > 2 && (
                  <span className="rounded-md bg-primary-accent/10 px-2 py-1 text-[11px] text-primary-accent">
                    +{product.included_parts.length - 2} more
                  </span>
                )}
              </div>
              <button 
                type="button"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowPartsModal(true); }}
                className="w-full flex items-center justify-between text-[11px] sm:text-xs text-primary-accent bg-primary-accent/10 hover:bg-primary-accent/20 border border-primary-accent/50 hover:border-primary-accent hover:shadow-[0_0_10px_rgba(255,107,0,0.3)] rounded-lg px-2.5 py-2 font-poppins font-semibold shrink-0 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap truncate pr-2">
                  <Package className="w-3.5 h-3.5 text-primary-accent animate-pulse" />
                  <span className="truncate font-bold">View or buy kit parts</span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="bg-primary-accent text-primary-bg px-1.5 py-0.5 rounded text-[10px] font-bold">{product.included_parts.length}</span>
                </div>
              </button>
            </div>
          )}
        </div>
      </motion.div>
      {showPartsModal && <PartsModal product={product} onClose={() => setShowPartsModal(false)} />}
    </>
  );
};

export default ProductCard;