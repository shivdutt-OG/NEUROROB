import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { XCircle, ArrowLeft } from 'lucide-react';

const OrderFailed = () => {
  return (
    <div className="min-h-[80vh] pt-32 px-4 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card-bg border border-border-color rounded-2xl p-8 max-w-lg w-full text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-red-500" />
        
        <XCircle className="w-20 h-20 text-red-500 mx-auto mb-6" />
        
        <h1 className="text-3xl font-bold font-poppins mb-2">Payment Failed</h1>
        <p className="text-secondary-text mb-8">
          We could not process your payment. Please try again or use a different payment method.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/products"
            className="flex items-center justify-center gap-2 bg-primary-accent hover:bg-hover-accent text-white py-3 px-6 rounded-xl transition-colors glow-orange-hover"
          >
            <ArrowLeft className="w-5 h-5" /> Back to Products
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderFailed;
