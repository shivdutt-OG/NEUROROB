import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Download, ArrowRight } from 'lucide-react';
import { generateInvoice } from '../utils/generateInvoice';

const OrderSuccess = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="min-h-screen pt-24 px-4 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Order Placed Successfully!</h2>
        <Link to="/" className="text-primary-accent hover:underline flex items-center gap-2">
          Return Home <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] pt-32 px-4 flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-card-bg border border-border-color rounded-2xl p-8 max-w-lg w-full text-center relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-accent to-hover-accent" />
        
        <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
        
        <h1 className="text-3xl font-bold font-poppins mb-2">Payment Successful!</h1>
        <p className="text-secondary-text mb-8">Thank you for your purchase. Your order has been placed.</p>
        
        <div className="bg-secondary-bg/50 rounded-xl p-4 mb-8 text-left border border-border-color">
          <p className="text-sm text-secondary-text mb-1">Order ID</p>
          <p className="font-mono font-bold mb-4">{order.id}</p>
          
          <p className="text-sm text-secondary-text mb-1">Amount Paid</p>
          <p className="font-bold text-lg text-primary-accent">₹{order.total_amount}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => generateInvoice(order)}
            className="flex items-center justify-center gap-2 bg-secondary-bg hover:bg-white/10 text-primary-text py-3 px-6 rounded-xl transition-colors border border-border-color"
          >
            <Download className="w-5 h-5" /> Download Invoice
          </button>
          <Link 
            to="/products"
            className="flex items-center justify-center gap-2 bg-primary-accent hover:bg-hover-accent text-white py-3 px-6 rounded-xl transition-colors glow-orange-hover"
          >
            Continue Shopping
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
