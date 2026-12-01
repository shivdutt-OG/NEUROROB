import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  Settings, 
  ShieldCheck, 
  Rocket, 
  RefreshCw, 
  Sliders, 
  ArrowRight, 
  Cpu, 
  BarChart, 
  Code,
  GraduationCap
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const AIAgent = () => {
  // Staggering container for hero content
  const heroContainer = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const heroItem = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 0.9] }
    }
  };

  const models = [
    {
      id: "NR-Assist",
      icon: MessageSquare,
      title: "NR-Assist",
      logo: "/ai-agent-logos/nr-assist.webp",
      desc: "General purpose assistant for businesses and enterprises.",
      features: ["Multi-domain support", "RAG enabled", "Function calling"],
      price: "₹4,999",
      color: "text-purple-500",
      bg: "bg-purple-500/10",
      border: "border-purple-500/30"
    },
    {
      id: "NR-EduTutor",
      icon: GraduationCap,
      title: "NR-EduTutor",
      logo: "/ai-agent-logos/nr-edututor.webp",
      desc: "AI tutor for personalized teaching and learning.",
      features: ["Curriculum aligned", "Quiz & assessment", "Multi-lingual support"],
      price: "₹3,999",
      color: "text-green-500",
      bg: "bg-green-500/10",
      border: "border-green-500/30"
    },
    {
      id: "NR-Insight",
      icon: BarChart,
      title: "NR-Insight",
      logo: "/ai-agent-logos/nr-insight.webp",
      desc: "Data analysis & insights agent for smart decision making.",
      features: ["Data analysis", "Visualization", "Report generation"],
      price: "₹6,999",
      color: "text-[#f37021]",
      bg: "bg-[#f37021]/10",
      border: "border-[#f37021]/30"
    },
    {
      id: "NR-DevMate",
      icon: Code,
      title: "NR-DevMate",
      logo: "/ai-agent-logos/nr-devmate.webp",
      desc: "Developer co-pilot for code, documentation and debugging.",
      features: ["Code generation", "Debug assistance", "API integration"],
      price: "₹4,999",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
      border: "border-blue-500/30"
    },
    {
      id: "NR-ListGenius",
      icon: BarChart,
      title: "NR-ListGenius",
      logo: "/ai-agent-logos/nr-listgenius.webp",
      desc: "Ai-tutor for listing bulk products on e-commerce platforms.",
      features: ["Data analysis", "Visualization", "Report generation"],
      price: "₹3,999",
      color: "text-green-500",
      bg: "bg-blue-500/10",
      border: "border-green-500/30"
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-[#f37021]/30 overflow-x-hidden font-sans">
      <Navbar />

      <div className="container mx-auto px-4 md:px-8 max-w-[1400px] pt-20 pb-16 relative z-10">
        
        {/* HERO SECTION */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 mb-24 relative">
          
          {/* Left Content */}
          <motion.div 
            className="flex-1 z-10 max-w-2xl order-2 lg:order-1"
            variants={heroContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={heroItem} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#f37021]/30 bg-[#f37021]/10 text-[#f37021] text-xs font-bold tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-[#f37021] animate-pulse"></span>
              AI Agent Platform
            </motion.div>
            
            <motion.h1 
              variants={heroItem}
              className="text-5xl md:text-6xl lg:text-[4.5rem] font-bold mb-4 tracking-tight leading-[1.1]"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500">Intelligent AI Agents,</span><br className="hidden lg:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500">Built for </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f37021] to-[#ffaa77]">Real-World Impact.</span>
            </motion.h1>
            
            <motion.p variants={heroItem} className="text-gray-400 text-lg md:text-xl mb-6 max-w-xl leading-relaxed font-light">
              NeuroRob AI Agents are powered by advanced LLMs and designed to automate tasks, enhance decision-making, and drive innovation across industries.
            </motion.p>
            
            <motion.div variants={heroItem} className="flex flex-wrap items-center gap-4">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 30px rgba(243,112,33,0.4)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-[#f37021] text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(243,112,33,0.3)]"
              >
                Explore Agents
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-transparent border border-gray-700 hover:border-gray-500 text-white px-8 py-3.5 rounded-xl font-medium transition-colors"
              >
                <MessageSquare className="w-5 h-5 text-gray-400" />
                Request Custom Agent
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Glowing Brain & Badges */}
          <motion.div 
            className="flex-1 relative w-full h-[400px] lg:h-[600px] flex items-center justify-center lg:-ml-12 lg:-mt-12 order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            {/* Core Brain Image */}
            <div className="relative z-10 w-[300px] h-[300px] lg:w-[450px] lg:h-[450px]">
              <motion.img 
                src="/ai_brain_glow.png" 
                alt="AI Brain Core" 
                className="w-full h-full object-contain relative z-10 mix-blend-screen drop-shadow-[0_0_30px_rgba(243,112,33,0.4)]"
                style={{ 
                  WebkitMaskImage: 'radial-gradient(circle at center, black 50%, transparent 70%)',
                  maskImage: 'radial-gradient(circle at center, black 50%, transparent 70%)'
                }}
                animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              {/* Deep fading overlays to blend the brain image seamlessly into the #0a0a0a background */}
              <div className="absolute inset-y-0 left-0 w-[20%] bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-20 pointer-events-none"></div>
              <div className="absolute inset-y-0 right-0 w-[20%] bg-gradient-to-l from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-20 pointer-events-none"></div>
              <div className="absolute inset-x-0 top-0 h-[20%] bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-20 pointer-events-none"></div>
              <div className="absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-20 pointer-events-none"></div>
            </div>

            {/* Floating Badges */}
            {[
              { label: "Natural Language Understanding", icon: MessageSquare, top: "10%", left: "5%", delay: 0 },
              { label: "Contextual Reasoning", icon: Cpu, top: "20%", right: "5%", delay: 1 },
              { label: "Task Automation", icon: Settings, top: "60%", left: "0%", delay: 2 },
              { label: "Decision Support", icon: BarChart, top: "50%", right: "0%", delay: 3 },
              { label: "Seamless Integration", icon: Settings, bottom: "10%", right: "20%", delay: 1.5 },
            ].map((badge, idx) => (
              <motion.div
                key={idx}
                className="flex absolute z-20 items-center gap-3 bg-[#111111]/80 backdrop-blur-md border border-gray-700/50 p-3 md:px-4 md:py-2.5 rounded-full md:rounded-xl shadow-2xl"
                style={{ top: badge.top, left: badge.left, right: badge.right, bottom: badge.bottom }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: badge.delay, ease: "easeInOut" }}
              >
                <div className="text-[#f37021]"><badge.icon className="w-5 h-5 md:w-5 md:h-5" /></div>
                <span className="hidden md:block text-sm font-medium text-gray-200">{badge.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* WHY CHOOSE SECTION */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-[#111111] border border-gray-800 rounded-3xl p-8 mb-24 shadow-2xl"
        >
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/4">
              <h3 className="text-[#f37021] text-xs font-bold tracking-widest uppercase mb-2">Why Choose</h3>
              <h2 className="text-3xl font-bold text-white">NeuroRob AI Agents?</h2>
            </div>
            
            <div className="lg:w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: ShieldCheck, title: "Secure & Private", desc: "Your data stays yours with enterprise-grade security." },
                { icon: Rocket, title: "Easy Integration", desc: "APIs & SDKs for seamless integration into any platform." },
                { icon: Sliders, title: "Customizable", desc: "Tailor models, personality and workflows." },
                { icon: RefreshCw, title: "Continuous Updates", desc: "Regular improvements and access to latest capabilities." }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -5 }}
                  className="flex flex-col gap-3 group"
                >
                  <div className="w-12 h-12 bg-black border border-gray-800 rounded-xl flex items-center justify-center text-[#f37021] group-hover:border-[#f37021]/50 group-hover:bg-[#f37021]/10 transition-colors">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-white text-base">{item.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* AGENT MODELS SECTION */}
        <div className="mb-20">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold uppercase tracking-wider text-white">Our AI Agent Models</h2>
            <motion.a 
              href="#all-agents"
              whileHover={{ x: 5 }}
              className="text-[#f37021] font-bold text-sm flex items-center gap-2 hover:text-[#d96015] transition-colors"
            >
              View All Agents <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {models.map((model, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -10, boxShadow: "0 20px 40px -15px rgba(0,0,0,0.5)" }}
                className="bg-[#111111] border border-gray-800 hover:border-gray-600 rounded-2xl p-6 flex flex-col transition-all group"
              >
                <div className="mb-5 flex h-36 items-center justify-center overflow-hidden rounded-xl bg-white p-2">
                  <img
                    src={model.logo}
                    alt={`${model.title} logo`}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="mb-4">
                  <h3 className={`text-xl font-bold ${model.color}`}>{model.title}</h3>
                </div>
                
                <p className="text-gray-400 text-sm mb-6 min-h-[40px] font-light leading-relaxed">
                  {model.desc}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {model.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-[#f37021] transition-colors"></div>
                      {feat}
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-between pt-6 border-t border-gray-800">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-500">Starting at</span>
                    <span className="text-white font-bold">{model.price} <span className="text-xs text-gray-500 font-normal">/ month</span></span>
                  </div>
                  <button className="px-4 py-2 rounded-lg border border-gray-700 hover:border-white text-xs font-bold transition-colors">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* BOTTOM CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#111111] border border-gray-800 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#f37021]/5 rounded-full blur-[50px] transform translate-x-32 -translate-y-32 group-hover:bg-[#f37021]/10 transition-colors"></div>
          
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-16 h-16 bg-black border border-gray-700 rounded-2xl flex items-center justify-center text-[#f37021]">
              <Cpu className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-white font-bold text-xl mb-1">Need a custom AI Agent?</h3>
              <p className="text-gray-400 text-sm">Tell us your requirements and we will build an AI Agent tailored for your needs.</p>
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="shrink-0 flex items-center gap-2 bg-[#f37021] hover:bg-[#d96015] text-white px-6 py-3.5 rounded-xl font-bold transition-colors shadow-lg relative z-10"
          >
            Request Custom Agent
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>

      </div>
      
      <div className="mt-10">
        <Footer />
      </div>
    </div>
  );
};

export default AIAgent;
