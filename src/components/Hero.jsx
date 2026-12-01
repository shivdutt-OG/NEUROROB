import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Wifi, Settings, Wrench, Hexagon } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] flex flex-col md:flex-row items-center overflow-hidden bg-primary-bg pt-24 pb-12 md:pb-16">
      
      {/* Background animated glowing orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-accent/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-[30rem] h-[30rem] bg-secondary-accent/10 rounded-full blur-[140px] pointer-events-none" />
      
      {/* Robot Image with Floating Badges - Top on Mobile, Right on Desktop */}
      <div className="w-full h-[50vh] md:h-[60vh] lg:h-[70vh] md:w-[50%] lg:w-[45%] order-1 md:order-2 relative z-10 flex items-center justify-center -mt-12 md:-mt-24 lg:-mt-32">
        
        {/* Main Robot Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{ 
            opacity: { duration: 0.8, ease: "easeOut" },
            scale: { duration: 0.8, ease: "easeOut" },
            y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 } 
          }}
          className="relative w-full max-w-lg md:max-w-xl lg:max-w-2xl z-20"
        >
          <img 
            src="/robot-hero.jpg" 
            alt="Futuristic Robot" 
            className="w-full h-auto object-contain drop-shadow-[0_0_30px_rgba(255,122,0,0.15)]"
            loading="lazy"
            style={{
              WebkitMaskImage: 'radial-gradient(50% 50% at 50% 50%, black 75%, transparent 100%)',
              maskImage: 'radial-gradient(50% 50% at 50% 50%, black 75%, transparent 100%)'
            }}
          />
        </motion.div>

        {/* Floating Badges */}
        {/* Top Left Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -45 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -10, 0], rotateY: [0, 15, 0, -15, 0], rotateX: [0, 10, 0, -10, 0] }}
          transition={{ 
            opacity: { duration: 0.5, delay: 0.2 },
            scale: { type: "spring", stiffness: 200, delay: 0.2 },
            rotate: { type: "spring", stiffness: 200, delay: 0.2 },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
            rotateY: { duration: 9, repeat: Infinity, ease: "easeInOut" },
            rotateX: { duration: 10, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-[15%] left-[5%] md:left-[8%] z-30 flex items-center justify-center w-16 h-16 md:w-20 md:h-20"
          style={{ perspective: 1000 }}
        >
          <Hexagon className="absolute inset-0 w-full h-full text-primary-accent/80 drop-shadow-[0_0_15px_rgba(255,122,0,0.8)]" strokeWidth={0.5} />
          <Wrench className="w-6 h-6 md:w-8 md:h-8 text-white relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" strokeWidth={1.5} />
        </motion.div>

        {/* Top Right Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: 45 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, 10, 0], rotateY: [0, -15, 0, 15, 0], rotateX: [0, -10, 0, 10, 0] }}
          transition={{ 
            opacity: { duration: 0.5, delay: 0.4 },
            scale: { type: "spring", stiffness: 200, delay: 0.4 },
            rotate: { type: "spring", stiffness: 200, delay: 0.4 },
            y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
            rotateY: { duration: 10, repeat: Infinity, ease: "easeInOut" },
            rotateX: { duration: 9, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute top-[20%] right-[5%] md:right-[5%] z-30 flex items-center justify-center w-20 h-20 md:w-24 md:h-24"
          style={{ perspective: 1000 }}
        >
          <Hexagon className="absolute inset-0 w-full h-full text-primary-accent/80 drop-shadow-[0_0_15px_rgba(255,122,0,0.8)]" strokeWidth={0.5} />
          <Cpu className="w-8 h-8 md:w-10 md:h-10 text-white relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" strokeWidth={1.5} />
        </motion.div>

        {/* Bottom Left Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: -45 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -12, 0], rotateY: [0, 12, 0, -12, 0], rotateX: [0, -8, 0, 8, 0] }}
          transition={{ 
            opacity: { duration: 0.5, delay: 0.6 },
            scale: { type: "spring", stiffness: 200, delay: 0.6 },
            rotate: { type: "spring", stiffness: 200, delay: 0.6 },
            y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.0 },
            rotateY: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            rotateX: { duration: 10, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute bottom-[25%] left-[10%] md:left-[5%] z-30 flex items-center justify-center w-14 h-14 md:w-16 md:h-16"
          style={{ perspective: 1000 }}
        >
          <Hexagon className="absolute inset-0 w-full h-full text-primary-accent/80 drop-shadow-[0_0_15px_rgba(255,122,0,0.8)]" strokeWidth={0.5} />
          <Settings className="w-5 h-5 md:w-6 md:h-6 text-white relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" strokeWidth={1.5} />
        </motion.div>

        {/* Bottom Right Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0, rotate: 45 }}
          animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, 10, 0], rotateY: [0, -12, 0, 12, 0], rotateX: [0, 8, 0, -8, 0] }}
          transition={{ 
            opacity: { duration: 0.5, delay: 0.8 },
            scale: { type: "spring", stiffness: 200, delay: 0.8 },
            rotate: { type: "spring", stiffness: 200, delay: 0.8 },
            y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
            rotateY: { duration: 10, repeat: Infinity, ease: "easeInOut" },
            rotateX: { duration: 8, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute bottom-[15%] right-[10%] md:right-[8%] z-30 flex items-center justify-center w-16 h-16 md:w-20 md:h-20"
          style={{ perspective: 1000 }}
        >
          <Hexagon className="absolute inset-0 w-full h-full text-primary-accent/80 drop-shadow-[0_0_15px_rgba(255,122,0,0.8)]" strokeWidth={0.5} />
          <Wifi className="w-6 h-6 md:w-8 md:h-8 text-white relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" strokeWidth={1.5} />
        </motion.div>
      </div>

      {/* Left Content - Bottom on Mobile, Left on Desktop */}
      <div className="w-full md:w-[50%] lg:w-[55%] order-2 md:order-1 px-6 pb-12 md:pb-0 md:pl-10 lg:pl-12 z-20 relative text-center md:text-left">
        {/* Welcome pill — first to appear */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.0 }}
          className="inline-block glass-panel rounded-full px-5 py-2 mb-6 border-primary-accent/30"
        >
          <span className="text-primary-accent text-sm font-bold tracking-widest uppercase flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full"
              style={{ animation: 'blinkDot 1.2s ease-in-out infinite' }}
            ></span>
            Welcome to the NeuroRob
          </span>
        </motion.div>

        {/* Heading — four words stagger in, one per line */}
        <h1
          className="text-5xl md:text-6xl lg:text-7xl font-bold font-orbitron tracking-wider mb-6 leading-[1.1]"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          {['THINK.', 'BUILD.', 'INNOVATE.', 'AUTOMATE.'].map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 + i * 0.15 }}
              className={`block ${i === 3 ? 'text-primary-accent text-glow' : ''}`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.95 }}
          className="text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500 font-semibold tracking-wide mb-6 drop-shadow-sm"
        >
          Robotics • AI • IoT • DIY Electronics
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 1.1 }}
          className="text-base md:text-lg text-gray-100 font-medium mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed drop-shadow-md"
        >
          NeuroRob is a dedicated platform focused on building, learning and innovating the future through robotics and technology. Join the revolution.
        </motion.p>

        {/* CTAs — last to fade in */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 1.25 }}
          className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
        >
          <Link to="/products">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto bg-primary-accent hover:bg-hover-accent text-primary-bg font-bold py-4 px-8 rounded-xl transition-all duration-300 glow-primary-hover uppercase tracking-wide relative overflow-hidden group"
            >
              <span className="relative z-10">Explore Products</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
            </motion.button>
          </Link>

        </motion.div>
      </div>

    </section>
  );
};

export default Hero;