import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ShoppingCart, X, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../store/useStore';
import { getImageUrl } from '../utils/getImageUrl';

const PartsModal = ({ product, onClose }) => {
  const addToCart = useStore((state) => state.addToCart);
  const showToast = useStore((state) => state.showToast);
  
  const cart = useStore(state => state.cart);
  
  const user = useStore(state => state.user);
  const isAuthenticated = useStore(state => state.isAuthenticated);
  const isNonCustomer = isAuthenticated && user && user.role !== 'customer';

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!product || !product.included_parts || product.included_parts.length === 0) return null;

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer" 
          onClick={onClose}
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#111111] rounded-2xl w-full max-w-5xl max-h-[90vh] shadow-2xl relative z-[2001] flex flex-col border border-gray-800"
        >
          <div className="p-5 border-b border-gray-800 flex justify-between items-center bg-[#1A1A1A] rounded-t-2xl shrink-0">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Package className="text-primary-accent" size={24} />
                Available Parts
              </h2>
              <p className="text-sm text-gray-400 mt-1">for {product.name}</p>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 bg-black/50 hover:bg-primary-accent text-white rounded-full transition-colors z-20"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="p-5 overflow-y-auto custom-scrollbar flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {product.included_parts.map(part => {
                const partInCart = cart.find(item => item.id === part.id);
                const partQty = partInCart ? partInCart.qty : 0;
                
                return (
                  <div key={part.id} className="bg-[#1A1A1A] border border-gray-800 rounded-xl overflow-hidden flex flex-col group hover:border-primary-accent/50 transition-colors">
                    <div className="h-32 bg-[#0A0A0A] relative flex items-center justify-center shrink-0">
                      {part.image_url ? (
                        <img 
                          src={getImageUrl(part.image_url)} 
                          alt={part.name} 
                          className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <Package size={40} className="text-gray-700" />
                      )}
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <div className="mb-2 flex justify-end">
                        <span className={`inline-block text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wide ${part.stock > 0 ? 'bg-green-500 text-black shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-red-500 text-white shadow-[0_0_10px_rgba(239,68,68,0.5)]'}`}>
                          {part.stock > 0 ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm mb-1 line-clamp-2 text-white">{part.name}</h3>
                      <p className="text-[#FF6B00] font-poppins font-bold text-lg mb-3 mt-auto">₹{part.price}</p>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (isNonCustomer) return;
                          addToCart({
                            id: part.id,
                            name: part.name,
                            price: part.price,
                            stock: part.stock,
                            image_url: part.image_url || product.image_url,
                            isPart: true,
                            kitId: product.id
                          }, 1);
                          showToast(`${part.name} added to cart`, 'success');
                        }}
                        disabled={isNonCustomer || part.stock === 0}
                        className={`w-full py-2 px-3 rounded-lg flex items-center justify-center gap-2 transition-all duration-300 text-sm font-bold ${
                          isNonCustomer || part.stock === 0
                            ? 'bg-[#2A2A2A] text-gray-500 cursor-not-allowed opacity-70'
                            : 'bg-primary-accent/10 text-primary-accent hover:bg-primary-accent hover:text-black border border-primary-accent/30'
                        }`}
                      >
                        <ShoppingCart className="w-4 h-4" />
                        {isNonCustomer ? 'Customers Only' : part.stock === 0 ? 'Out of Stock' : `Add to cart${partQty > 0 ? ` (${partQty})` : ''}`}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};

export default PartsModal;
