import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  const companyLinks = [
    { name: 'Visit Us', link: '/workspace' },
    { name: 'Traceworks (PCB)', link: '/services/traceworks' },
    { name: 'Layerworks (3D Print)', link: '/services/layerworks' },
    { name: 'Contact', link: '/#contact' }
  ];

  const productLinks = [
    { name: 'Robotics Kits', link: '/products?category=Robotics%20Kits' },
    { name: 'AI & IoT', link: '/products?category=AI%20and%20IoT%20Kits' },
    { name: 'DIY Electronics', link: '/products?category=DIY%20Electronics' }
  ];

  const legalLinks = [
    { name: 'Terms & Conditions', link: '/terms' },
    { name: 'Privacy Policy', link: '/privacy' },
    { name: 'Refund & Cancellation', link: '/refund' }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative glass-panel border-t border-border-color/50 pt-20 pb-8 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[200px] bg-primary-accent/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Company Column */}
          <div className="lg:col-span-2 lg:pr-12">
            <Link to="/" className="flex items-center gap-2 mb-6 group shrink-0 flex-nowrap">
              <img
                src="/logo.svg"
                alt="NeuroRob logo"
                loading="lazy"
                className="h-16 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_15px_rgba(255,122,0,0.35)] -ml-2"
              />
              <span
                className="text-3xl font-bold font-orbitron tracking-wide whitespace-nowrap"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500">NEURO</span><span className="text-primary-accent">ROB</span><sup className="text-sm text-secondary-text align-super ml-0.5">™</sup>
              </span>
            </Link>
            <div className="bg-white rounded-md p-1.5 inline-flex items-center mb-6">
              <img
                src="/msme-logo.png"
                alt="MSME Registered — Micro, Small & Medium Enterprises"
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-secondary-text mb-6 text-sm leading-relaxed">
              Empowering students, innovators and makers through robotics, AI and hands-on technology learning.
            </p>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-1">
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-primary-text">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.link}
                    onClick={scrollToTop}
                    className="text-secondary-text hover:text-primary-accent transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-primary-accent group-hover:w-3 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Links */}
          <div className="lg:col-span-1">
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-primary-text">Products</h4>
            <ul className="space-y-3">
              {productLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.link}
                    onClick={scrollToTop}
                    className="text-secondary-text hover:text-primary-accent transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-primary-accent group-hover:w-3 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-1">
            <h4 className="font-bold text-sm mb-6 uppercase tracking-widest text-primary-text">Legal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.link}
                    onClick={scrollToTop}
                    className="text-secondary-text hover:text-primary-accent transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-primary-accent group-hover:w-3 transition-all duration-300"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border-color/50 pt-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-secondary-text text-sm">
            © {new Date().getFullYear()} <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500">Neuro</span><span className="text-primary-accent">Rob</span><sup className="text-[10px] align-super ml-0.5">™</sup>. All rights reserved.
            <span className="block sm:inline sm:ml-1 text-xs text-secondary-text/70">A unit of NEUROSIL AI TECHNO LLP.</span>
          </p>
          <button 
            onClick={scrollToTop}
            className="mt-4 sm:mt-0 w-10 h-10 rounded-full border border-border-color bg-card-bg flex items-center justify-center text-secondary-text hover:text-primary-accent hover:border-primary-accent transition-all duration-300 hover:shadow-[0_0_10px_rgba(255,122,0,0.3)]"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;