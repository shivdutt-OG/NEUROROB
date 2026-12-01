import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, ChevronDown, LogOut, LayoutDashboard, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../store/useStore';
import CartDrawer from './CartDrawer';
import LoginModal from './LoginModal';
import HelpModal from './HelpModal';


import { getImageUrl } from '../utils/getImageUrl';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProjectsDropdownOpen, setIsProjectsDropdownOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const location = useLocation();
  const cartCount = useStore(state => state.cart.reduce((total, item) => total + item.qty, 0));
  const isAuthenticated = useStore(state => state.isAuthenticated);
  const user = useStore(state => state.user);
  const logout = useStore(state => state.logout);
  const productsList = useStore(state => state.productsList);
  const fetchProducts = useStore(state => state.fetchProducts);


  const prevCountRef = useRef(cartCount);
  const [bumpKey, setBumpKey] = useState(0);
  
  const profileDropdownRef = useRef(null);
  const searchRef = useRef(null);
  const projectsDropdownRef = useRef(null);
  const servicesDropdownRef = useRef(null);

  useEffect(() => {
    if (productsList.length === 0) fetchProducts();
  }, [productsList.length, fetchProducts]);

  useEffect(() => {
    if (cartCount > prevCountRef.current) {
      setBumpKey((k) => k + 1);
    }
    prevCountRef.current = cartCount;
  }, [cartCount]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
      if (projectsDropdownRef.current && !projectsDropdownRef.current.contains(event.target)) {
        setIsProjectsDropdownOpen(false);
      }
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(event.target)) {
        setIsServicesDropdownOpen(false);
      }
    };
    
    if (isProfileDropdownOpen || isSearchOpen || isProjectsDropdownOpen || isServicesDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isProfileDropdownOpen, isSearchOpen, isProjectsDropdownOpen, isServicesDropdownOpen]);

  const searchResults = {
    products: (Array.isArray(productsList) ? productsList : [])
      .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
      .slice(0, 5)
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Visit Us', path: '/workspace' }
  ];

  const projectItems = [
    { name: 'AI Agent', path: '/ai-agent' }
  ];

  const serviceItems = [
    { name: 'NeuroRob ProtoLab', path: '/services/protolab' },
    { name: 'Traceworks (PCB)', path: '/services/traceworks' },
    { name: 'Layerworks (3D Print)', path: '/services/layerworks' }
  ];

  return (
    <>
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-border-color/50 transition-all duration-300 backdrop-blur-md bg-[#0a0a0a]/80">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group shrink-0">
              <img
                src="/logo.svg"
                alt="NeuroRob logo"
                loading="lazy"
                className="h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span
                className="text-2xl md:text-3xl font-bold font-orbitron tracking-wide"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-500">NEURO</span><span className="text-primary-accent">ROB</span><sup className="text-sm md:text-base text-secondary-text align-super ml-0.5">™</sup>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8 items-center">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`relative group font-medium transition-colors duration-300 ${
                      isActive ? 'text-primary-accent' : 'text-primary-text hover:text-primary-accent'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-indicator"
                        className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary-accent rounded-full"
                      />
                    )}
                    {!isActive && (
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-accent transition-all duration-300 group-hover:w-full rounded-full"></span>
                    )}
                  </Link>
                );
              })}

              {/* Innovations Dropdown */}
              <div 
                className="relative group flex items-center h-full" 
                ref={projectsDropdownRef}
                onMouseEnter={() => setIsProjectsDropdownOpen(true)}
                onMouseLeave={() => setIsProjectsDropdownOpen(false)}
              >
                <button
                  onClick={() => setIsProjectsDropdownOpen(!isProjectsDropdownOpen)}
                  className={`flex items-center gap-1 font-medium transition-colors duration-300 py-2 ${
                    projectItems.some(p => p.path === location.pathname)
                      ? 'text-primary-accent'
                      : 'text-primary-text hover:text-primary-accent'
                  }`}
                >
                  Innovations
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isProjectsDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isProjectsDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 pt-6 w-56 z-50"
                    >
                      <div className="bg-[#0a0a0a]/95 border border-border-color/50 rounded-xl shadow-2xl p-2 flex flex-col gap-1 backdrop-blur-xl">
                        {projectItems.map((project) => (
                          <Link
                            key={project.name}
                            to={project.path}
                            onClick={() => setIsProjectsDropdownOpen(false)}
                            className={`px-4 py-3 text-sm font-medium rounded-lg border transition-all duration-300 ${
                              location.pathname === project.path
                                ? 'border-primary-accent text-white bg-primary-accent/10'
                                : 'border-transparent text-gray-300 hover:border-primary-accent hover:text-white hover:bg-secondary-bg/30'
                            }`}
                          >
                            {project.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Our Services Dropdown */}
              <div 
                className="relative group flex items-center h-full" 
                ref={servicesDropdownRef}
                onMouseEnter={() => setIsServicesDropdownOpen(true)}
                onMouseLeave={() => setIsServicesDropdownOpen(false)}
              >
                <button
                  onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                  className={`flex items-center gap-1 font-medium transition-colors duration-300 py-2 ${
                    serviceItems.some(s => s.path === location.pathname)
                      ? 'text-primary-accent'
                      : 'text-primary-text hover:text-primary-accent'
                  }`}
                >
                  Our Services
                  <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isServicesDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isServicesDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 pt-6 w-56 z-50"
                    >
                      <div className="bg-[#0a0a0a]/95 border border-border-color/50 rounded-xl shadow-2xl p-2 flex flex-col gap-1 backdrop-blur-xl">
                        {serviceItems.map((service) => (
                          <Link
                            key={service.name}
                            to={service.path}
                            onClick={() => setIsServicesDropdownOpen(false)}
                            className={`px-4 py-3 text-sm font-medium rounded-lg border transition-all duration-300 ${
                              location.pathname === service.path
                                ? 'border-primary-accent text-white bg-primary-accent/10'
                                : 'border-transparent text-gray-300 hover:border-primary-accent hover:text-white hover:bg-secondary-bg/30'
                            }`}
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-3 sm:space-x-5">
              <div className="relative hidden sm:block" ref={searchRef}>
                <button 
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  className={`text-secondary-text hover:text-primary-accent transition-colors ${isSearchOpen ? 'text-primary-accent' : ''}`}
                >
                  <Search className="w-5 h-5" />
                </button>
                
                <AnimatePresence>
                  {isSearchOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-4 w-96 bg-[#111111] border border-border-color rounded-xl shadow-2xl z-50 overflow-hidden"
                    >
                      <div className="p-3 border-b border-border-color flex items-center gap-2">
                        <Search className="w-4 h-4 text-secondary-text" />
                        <input
                          type="text"
                          placeholder="Search products..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-transparent border-none focus:outline-none text-white text-sm"
                          autoFocus
                        />
                        {searchQuery && (
                          <button onClick={() => setSearchQuery('')} className="text-secondary-text hover:text-white">
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                      
                      <div className="max-h-[60vh] overflow-y-auto">
                        {searchQuery.trim() === '' ? (
                          <div className="p-8 text-center text-secondary-text text-sm">
                            Start typing to search...
                          </div>
                        ) : searchResults.products.length === 0 ? (
                          <div className="p-8 text-center text-secondary-text text-sm">
                            No results found for {searchQuery}
                          </div>
                        ) : (
                          <div className="p-2 space-y-4">
                            {searchResults.products.length > 0 && (
                              <div>
                                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 px-2 pt-2">Products</h3>
                                <div className="space-y-1">
                                  {searchResults.products.map(p => (
                                    <Link
                                      key={p.id}
                                      to={`/products`}
                                      onClick={() => setIsSearchOpen(false)}
                                      className="flex items-center gap-3 p-2 hover:bg-secondary-bg rounded-lg transition-colors group"
                                    >
                                      <img src={getImageUrl(p.image_url)} alt={p.name} className="w-10 h-10 object-cover rounded bg-secondary-bg" />
                                      <div className="flex-1 min-w-0">
                                        <p className="text-sm text-white font-medium truncate group-hover:text-primary-accent">{p.name}</p>
                                        <p className="text-xs text-primary-accent font-bold">₹{p.price}</p>
                                      </div>
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                            

                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative text-secondary-text hover:text-primary-accent transition-colors group"
              >
                <motion.span
                  key={bumpKey}
                  initial={{ scale: 1 }}
                  animate={{ scale: [1, 1.35, 1] }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="inline-flex"
                >
                  <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </motion.span>
                {cartCount > 0 && (
                  <motion.span
                    key={`badge-${bumpKey}`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    className="absolute -top-2 -right-2 bg-primary-accent text-primary-bg text-[10px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center glow-orange"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </button>
              
              {/* User / Login (Desktop Only) */}
              <div className="hidden md:flex items-center gap-4">
                {isAuthenticated && user ? (
                  <div className="relative flex items-center gap-4" ref={profileDropdownRef}>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="text-primary-accent hover:text-white font-bold transition-colors glow-orange-hover text-sm border border-primary-accent px-3 py-1.5 rounded-lg bg-primary-accent/10">
                        Admin Panel
                      </Link>
                    )}
                    <button 
                      onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                      className="flex items-center gap-2 text-secondary-text hover:text-primary-accent transition-colors"
                    >
                      <User className="w-5 h-5" />
                      <span className="font-medium text-sm">{user.name?.split(' ')[0] || 'User'}</span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>
                    
                    <AnimatePresence>
                      {isProfileDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px' }}
                          className="w-48 bg-[#111111] border border-primary-accent/20 rounded-xl overflow-hidden shadow-xl z-50"
                        >
                          <div className="p-3 border-b border-primary-accent/10">
                            <p className="text-xs text-gray-400">Signed in as</p>
                            <p className="text-sm font-bold text-white truncate">{user.email}</p>
                            {user.role && <span className="inline-block mt-1 px-2 py-0.5 text-[10px] uppercase font-bold bg-primary-accent/20 text-primary-accent rounded-full">{user.role}</span>}
                          </div>
                          <div className="p-2">
                            {user.role === 'customer' && (
                              <Link
                                to="/dashboard"
                                onClick={() => setIsProfileDropdownOpen(false)}
                                className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-primary-accent/10 rounded-lg transition-colors"
                              >
                                <LayoutDashboard className="w-4 h-4" />
                                Dashboard
                              </Link>
                            )}
                            <button
                              onClick={() => {
                                logout();
                                setIsProfileDropdownOpen(false);
                              }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                            >
                              <LogOut className="w-4 h-4" />
                              Logout
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <button 
                    onClick={() => setIsLoginModalOpen(true)}
                    className="flex items-center gap-2 text-secondary-text hover:text-primary-accent transition-colors"
                  >
                    <User className="w-5 h-5" />
                    <span className="font-medium text-sm">Login</span>
                  </button>
                )}
              </div>

              {/* Need Help Button */}
              <button
                onClick={() => setIsHelpModalOpen(true)}
                className="relative text-primary-accent hover:text-hover-accent transition-colors flex items-center justify-center"
                aria-label="Need Help?"
              >
                <HelpCircle className="w-6 h-6" />
              </button>

              {/* Mobile Menu Toggle */}
              <button 
                className="md:hidden text-secondary-text hover:text-primary-accent"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#111111] border-b border-border-color fixed top-[64px] left-0 w-full max-h-[calc(100vh-64px)] overflow-y-auto z-40"
          >
            <div className="flex flex-col py-4 px-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 font-medium transition-colors rounded-lg mb-1 ${
                    location.pathname === item.path
                      ? 'text-primary-accent bg-secondary-bg/50 border-l-4 border-primary-accent'
                      : 'text-secondary-text hover:text-primary-text hover:bg-secondary-bg/30 border-l-4 border-transparent'
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              <div className="px-4 py-2 mt-2 font-bold text-gray-500 uppercase tracking-wider text-xs">
                Innovations
              </div>
              <div className="pl-4 flex flex-col gap-1 mb-2">
                {projectItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3 font-medium transition-colors rounded-lg ${
                      location.pathname === item.path
                        ? 'text-primary-accent bg-secondary-bg/50 border-l-4 border-primary-accent'
                        : 'text-secondary-text hover:text-primary-text hover:bg-secondary-bg/30 border-l-4 border-transparent'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="px-4 py-2 mt-2 font-bold text-gray-500 uppercase tracking-wider text-xs">
                Our Services
              </div>
              <div className="pl-4 flex flex-col gap-1 mb-2">
                {serviceItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-4 py-3 font-medium transition-colors rounded-lg ${
                      location.pathname === item.path
                        ? 'text-primary-accent bg-secondary-bg/50 border-l-4 border-primary-accent'
                        : 'text-secondary-text hover:text-primary-text hover:bg-secondary-bg/30 border-l-4 border-transparent'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              
              <div className="mt-2 pt-4 border-t border-gray-800">
                {isAuthenticated && user ? (
                  <div className="flex flex-col gap-2">
                    <div className="px-4 py-2 mb-2">
                      <p className="text-sm text-gray-400">Signed in as <span className="font-bold text-white">{user.name?.split(' ')[0] || 'User'}</span></p>
                    </div>
                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`px-4 py-3 font-bold transition-colors text-primary-accent hover:text-white bg-primary-accent/10 border-l-4 border-primary-accent rounded-lg mb-1`}
                      >
                        Admin Panel
                      </Link>
                    )}
                    {user.role === 'customer' && (
                      <Link
                        to="/dashboard"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-3 font-medium text-gray-300 hover:text-white hover:bg-secondary-bg/50 rounded-lg transition-colors"
                      >
                        <LayoutDashboard className="w-5 h-5" />
                        Dashboard
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-4 py-3 font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                    >
                      <LogOut className="w-5 h-5" />
                      Logout
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      setIsLoginModalOpen(true);
                    }}
                    className="flex items-center gap-2 px-4 py-3 font-medium text-secondary-text hover:text-primary-accent transition-colors rounded-lg w-full"
                  >
                    <User className="w-5 h-5" />
                    <span>Login</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onLoginRequest={() => {
          setIsCartOpen(false);
          setIsLoginModalOpen(true);
        }}
      />
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
      <HelpModal isOpen={isHelpModalOpen} onClose={() => setIsHelpModalOpen(false)} />
    </>
  );
};

export default Navbar;