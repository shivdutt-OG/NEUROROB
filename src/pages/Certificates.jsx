import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Award, Download, Share2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoginModal from '../components/LoginModal';
import useStore from '../store/useStore';

const Certificates = () => {
  const isAuthenticated = useStore(state => state.isAuthenticated);
  const user = useStore(state => state.user);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Mock certificates data
  const certificates = [
    {
      id: 1,
      title: "Introduction to AI & Robotics",
      date: "2023-10-15",
      issuer: "NeuroRob Technologies",
      credentialId: "NR-2023-1015-AI"
    },
    {
      id: 2,
      title: "Advanced IoT Systems",
      date: "2024-02-20",
      issuer: "NeuroRob Technologies",
      credentialId: "NR-2024-0220-IOT"
    }
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-primary-bg">
      <Navbar />
      
      <section className="relative pt-32 pb-20 overflow-hidden border-b border-border-color">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-accent/10 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-poppins uppercase tracking-tight">
              My <span className="text-primary-accent text-glow">Certificates</span>
            </h1>
            <p className="text-xl text-secondary-text max-w-2xl mx-auto font-light">
              View and download your earned certificates from our programs.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          {!isAuthenticated ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel p-12 rounded-2xl text-center border border-border-color max-w-4xl mx-auto"
            >
              <div className="w-20 h-20 mx-auto bg-primary-accent/10 rounded-full flex items-center justify-center mb-6 text-primary-accent shadow-[0_0_15px_rgba(255,122,0,0.3)]">
                <Lock className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-bold font-poppins mb-4">Login Required</h2>
              <p className="text-secondary-text mb-8 max-w-md mx-auto">
                You need to be logged in to access and download your certificates.
              </p>
              <button
                onClick={() => setIsLoginModalOpen(true)}
                className="bg-primary-accent text-primary-bg font-bold py-3 px-8 rounded-xl hover:bg-hover-accent transition-all duration-300 glow-orange"
              >
                Login Now
              </button>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {certificates.length > 0 ? (
                certificates.map((cert) => (
                  <div key={cert.id} className="glass-panel rounded-2xl border border-border-color overflow-hidden hover:border-primary-accent/50 transition-all duration-300 group">
                    <div className="bg-secondary-bg/50 p-8 text-center relative border-b border-border-color/50">
                      <div className="absolute inset-0 opacity-10 bg-[url('/grid-pattern.svg')] bg-center pointer-events-none"></div>
                      <Award className="w-16 h-16 text-primary-accent mx-auto mb-4 drop-shadow-[0_0_10px_rgba(255,122,0,0.5)]" />
                      <h3 className="text-xl font-bold font-poppins text-white mb-1">{cert.title}</h3>
                      <p className="text-primary-accent font-medium text-sm">Certificate of Completion</p>
                    </div>
                    
                    <div className="p-6">
                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-500">Issued by</span>
                          <span className="text-white font-medium">{cert.issuer}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-500">Issue Date</span>
                          <span className="text-white font-medium">{cert.date}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-500">Credential ID</span>
                          <span className="text-gray-300 font-mono text-xs">{cert.credentialId}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 bg-primary-accent text-primary-bg rounded-xl font-bold hover:bg-hover-accent transition-colors glow-orange text-sm">
                          <Download className="w-4 h-4" /> Download PDF
                        </button>
                        <button className="p-2.5 bg-secondary-bg/50 border border-border-color text-secondary-text rounded-xl hover:text-white hover:border-gray-500 transition-colors" title="Share Certificate">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full glass-panel p-12 rounded-2xl text-center border border-border-color">
                  <div className="w-16 h-16 mx-auto bg-gray-800 rounded-full flex items-center justify-center mb-6 text-gray-400">
                    <Award className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-poppins mb-3">No Certificates Yet</h3>
                  <p className="text-secondary-text mb-6">
                    Complete our courses and programs to earn your certificates.
                  </p>
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 bg-primary-accent text-primary-bg font-bold py-3 px-6 rounded-xl hover:bg-hover-accent transition-all duration-300"
                  >
                    View Home <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </div>
  );
};

export default Certificates;
