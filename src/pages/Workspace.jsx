import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SectionHeader from '../components/SectionHeader';

const Workspace = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#f37021]/30 overflow-x-hidden flex flex-col">
      <Navbar />

      {/* Hero Header Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden flex-shrink-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#f37021]/10 rounded-full blur-[130px] pointer-events-none z-0"
        />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeader title="Visit Our Innovation Lab" align="center" className="mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold font-orbitron tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 mb-4">
              Where Innovation <span className="text-primary-accent text-glow">Happens</span>
            </h1>
            <p className="text-lg md:text-xl text-secondary-text max-w-2xl mx-auto font-poppins">
              Explore the environments where we design, build, and bring futuristic ideas to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Showcases Section */}
      <section className="pb-32 relative z-10 flex-grow">
        <div className="container mx-auto px-4 relative">
          
          {/* Innovation Lab */}
          <div className="flex flex-col lg:flex-row gap-12 items-center max-w-6xl mx-auto lg:justify-center py-8 md:py-12">
            {/* Left side Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2 lg:order-2"
            >
              <div className="relative rounded-2xl overflow-hidden border border-border-color/50 group shadow-2xl">
                <div className="absolute inset-0 bg-primary-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none mix-blend-overlay" />
                <img
                  src="/office 2.jpeg"
                  alt="NeuroRob innovation lab"
                  loading="lazy"
                  className="w-full h-auto max-h-[450px] object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </motion.div>

            {/* Right side Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full lg:w-1/2 lg:order-1 space-y-6"
            >
              <h3 className="text-3xl font-bold font-poppins text-primary-text">Our Innovation Lab</h3>
              <p className="text-secondary-text leading-relaxed text-lg font-poppins">
                Visit the place where ideas become reality. Our innovation lab brings together creativity, collaboration, and hands-on technology to turn ambitious ideas into meaningful results. <strong>Think big, work smart, stay curious, and build the future together.</strong>
              </p>

              <div className="glass-panel p-6 rounded-xl border border-border-color/50 mt-6 relative overflow-hidden group hover:border-primary-accent transition-colors duration-300">
                <div className="absolute left-0 top-0 w-1 h-full bg-primary-accent transition-all duration-300 group-hover:w-full group-hover:bg-primary-accent/5 z-0" />
                <div className="relative z-10">
                  <h4 className="font-bold text-xl mb-2 text-primary-text flex items-center gap-2">
                    <span className="text-primary-accent text-2xl">📍</span> Visit Us
                  </h4>
                  <p className="text-secondary-text italic text-lg ml-8 font-poppins">
                    Maker Lab - 1, 2nd Floor, Anviksha Building, GSFC University, Vadodara - 391750
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Workspace;