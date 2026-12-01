import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Clock, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Resources = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-primary-bg flex flex-col">
      <Navbar />
      
      <div className="flex-grow flex items-center justify-center pt-32 pb-20 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary-accent/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl mx-auto glass-panel p-12 rounded-3xl border border-border-color shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            <div className="w-24 h-24 mx-auto bg-primary-accent/10 rounded-full flex items-center justify-center mb-8 relative">
              <div className="absolute inset-0 border-2 border-primary-accent/30 rounded-full animate-ping"></div>
              <BookOpen className="w-12 h-12 text-primary-accent relative z-10" />
              <div className="absolute -bottom-2 -right-2 bg-[#111111] rounded-full p-2 border border-border-color">
                <Clock className="w-5 h-5 text-gray-400" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-poppins uppercase tracking-tight">
              Resources <span className="text-primary-accent text-glow">Coming Soon</span>
            </h1>
            
            <p className="text-lg text-secondary-text mb-8">
              We are working hard to bring you the best learning materials, guides, and documentation for all your robotics and AI needs. Stay tuned!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-secondary-bg/50 border border-primary-accent/50 text-white rounded-xl hover:bg-primary-accent/10 hover:border-primary-accent transition-all duration-300 font-medium"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Link>

            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Resources;
