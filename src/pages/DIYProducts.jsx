import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronDown, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import Footer from '../components/Footer';
import useStore from '../store/useStore';

const DIYProducts = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All');
  const [sortBy, setSortBy] = useState('alphabetical');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isSortMenuOpen, setIsSortMenuOpen] = useState(false);
  const sortMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sortMenuRef.current && !sortMenuRef.current.contains(event.target)) {
        setIsSortMenuOpen(false);
      }
    };
    if (isSortMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSortMenuOpen]);

  const productsList = useStore(state => state.productsList);
  const fetchProducts = useStore(state => state.fetchProducts);
  const recentProducts = useStore(state => state.recentProducts || []);
  const addRecentProduct = useStore(state => state.addRecentProduct);

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    if (addRecentProduct) addRecentProduct(product);
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const activeCategory = categoryParam ?? selectedCategory;

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  const mapCategory = (cat) => {
    const lowerCat = String(cat).toLowerCase();
    if (['arduino', 'esp', 'esp32', 'diy electronics'].includes(lowerCat)) return 'DIY Electronics';
    if (['robotics', 'robotics kits', 'robotics kit'].includes(lowerCat)) return 'Robotics Kits';
    if (['ai kit', 'ai kits', 'ai and iot kits'].includes(lowerCat)) return 'AI and IoT Kits';
    return cat;
  };

  const mappedProductsList = productsList.map(p => ({ ...p, category: mapCategory(p.category) }));

  const categories = ['All', ...new Set(mappedProductsList.map(product => product.category))];

  const filteredProducts = mappedProductsList.filter(product => {
    const categoryMatch = activeCategory === 'All' || product.category === activeCategory;
    const searchMatch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'alphabetical-desc') return b.name.localeCompare(a.name);
    return a.name.localeCompare(b.name);
  });

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    if (window.innerWidth < 1024) {
      setShowFilters(false);
    }
    setTimeout(() => {
      const element = document.getElementById('products-section');
      if (element) {
        const top = element.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }, 100);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    const element = document.getElementById('products-section');
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const ITEMS_PER_PAGE = 6;
  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = sortedProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const sortOptions = [
    { value: 'alphabetical', label: 'Alphabetical (A-Z)' },
    { value: 'alphabetical-desc', label: 'Alphabetical (Z-A)' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' }
  ];

  return (
    <div className="relative min-h-screen">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative bg-secondary-bg/50 py-32 overflow-hidden border-b border-border-color">
        <div className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat mix-blend-overlay"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary-accent/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 font-poppins uppercase tracking-tight">
              <span className="text-primary-accent text-glow">Products</span>
            </h1>
            <p className="text-xl text-secondary-text max-w-2xl mx-auto font-light">
              Explore our wide range of robotics kits, electronics and components.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16" id="products-section">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            
            {/* Sidebar */}
            <div className="w-full lg:w-1/4 lg:sticky lg:top-24 z-20">
              <div className="liquid-glass rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6 border-b border-border-color/50 pb-4">
                  <h2 className="text-xl font-bold font-poppins uppercase tracking-wide">Filters</h2>
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden text-primary-accent"
                  >
                    <Filter className="w-5 h-5" />
                  </button>
                </div>

                <AnimatePresence>
                  {(showFilters || window.innerWidth >= 1024) && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="space-y-8 overflow-hidden lg:overflow-visible"
                    >
                      {/* Search */}
                      <div>
                        <div className="relative">
                          <input 
                            type="text"
                            placeholder="Search products..."
                            value={searchQuery}
                            onChange={(e) => handleSearchChange(e.target.value)}
                            className="w-full bg-secondary-bg/50 border border-border-color rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-primary-accent transition-colors placeholder-secondary-text"
                          />
                          <Search className="w-4 h-4 absolute left-4 top-3.5 text-secondary-text" />
                        </div>
                      </div>

                      {/* Categories */}
                      <div>
                        <h3 className="font-bold mb-4 text-sm text-secondary-text uppercase tracking-widest">Categories</h3>
                        <div className="space-y-1">
                          {categories.map((category) => (
                            <button
                              key={category}
                              onClick={() => handleCategorySelect(category)}
                              className={`flex items-center justify-between w-full text-left px-4 py-2.5 rounded-xl transition-all duration-300 ${
                                activeCategory === category
                                  ? 'bg-primary-accent text-primary-bg font-bold glow-orange'
                                  : 'hover:bg-secondary-bg text-secondary-text hover:text-primary-text'
                              }`}
                            >
                              <span>{category}</span>
                              <span className="text-xs opacity-60">
                                {category === 'All' ? mappedProductsList.length : mappedProductsList.filter(p => p.category === category).length}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>


                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Product Grid */}
            <div className="w-full lg:w-3/4">
              <div className="flex flex-col sm:flex-row justify-between items-center mb-8 bg-card-bg/40 backdrop-blur-md border border-border-color p-4 rounded-2xl relative z-40">
                <p className="text-secondary-text text-sm mb-4 sm:mb-0">
                  Showing <span className="font-bold text-primary-text">{sortedProducts.length}</span> results
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="relative" ref={sortMenuRef}>
                    <button
                      onClick={() => setIsSortMenuOpen(!isSortMenuOpen)}
                      className="bg-transparent border border-primary-accent rounded-full py-2.5 pl-5 pr-10 text-sm text-white appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary-accent transition-colors flex items-center justify-between min-w-[200px]"
                    >
                      <span className="truncate font-medium">{sortOptions.find(o => o.value === sortBy)?.label}</span>
                    </button>
                    <ChevronDown className={`absolute right-4 top-3 w-4 h-4 text-primary-accent pointer-events-none transition-transform duration-300 ${isSortMenuOpen ? 'rotate-180' : ''}`} />

                    <AnimatePresence>
                      {isSortMenuOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute right-0 mt-2 w-56 bg-[#111111] border border-gray-800 rounded-xl shadow-2xl overflow-hidden z-50 backdrop-blur-xl"
                        >
                          {sortOptions.map((option) => (
                            <button
                              key={option.value}
                              onClick={() => {
                                setSortBy(option.value);
                                setIsSortMenuOpen(false);
                                setTimeout(() => {
                                  const element = document.getElementById('products-section');
                                  if (element) {
                                    const top = element.getBoundingClientRect().top + window.scrollY - 100;
                                    window.scrollTo({ top, behavior: 'smooth' });
                                  }
                                }, 100);
                              }}
                              className={`w-full text-left px-5 py-3 text-sm transition-all duration-300 ${sortBy === option.value ? 'text-primary-accent bg-primary-accent/10 font-bold border-l-2 border-primary-accent' : 'text-gray-300 hover:text-white hover:bg-[#1A1A1A] border-l-2 border-transparent'}`}
                            >
                              {option.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {sortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginatedProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <ProductCard product={product} onSelectProduct={handleSelectProduct} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 glass-panel rounded-2xl">
                  <p className="text-xl text-secondary-text">No products found matching your criteria.</p>
                  <button 
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="mt-6 text-primary-accent hover:underline"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center mt-12">
                  <div className="flex space-x-2">
                    <button 
                      disabled={currentPage === 1}
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-card-bg border border-border-color hover:bg-secondary-bg hover:text-primary-accent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      ←
                    </button>
                    {Array.from({ length: totalPages }).map((_, i) => {
                      const page = i + 1;
                      return (
                        <button 
                          key={page}
                          onClick={() => handlePageChange(page)}
                          className={`w-10 h-10 flex items-center justify-center rounded-lg font-bold transition-all ${page === currentPage ? 'bg-primary-accent text-primary-bg glow-orange' : 'bg-card-bg border border-border-color hover:bg-secondary-bg hover:text-primary-accent'}`}
                        >
                          {page}
                        </button>
                      );
                    })}
                    <button 
                      disabled={currentPage === totalPages}
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      className="w-10 h-10 flex items-center justify-center rounded-lg bg-card-bg border border-border-color hover:bg-secondary-bg hover:text-primary-accent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      →
                    </button>
                  </div>
                </div>
              )}

              {/* Recently Viewed Products */}
              {recentProducts.length > 0 && (
                <div className="mt-24 pt-8 border-t border-border-color/50">
                  <h3 className="text-xl font-bold font-poppins mb-6 uppercase tracking-wide text-primary-text flex items-center gap-2">
                    Recently Viewed
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                    {recentProducts.map((product, index) => (
                      <motion.div
                        key={`recent-${product.id}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                      >
                        <ProductCard product={product} onSelectProduct={handleSelectProduct} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </div>
  );
};

export default DIYProducts;