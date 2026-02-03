import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '../components/marketplace/ProductCard';
import { Search, Leaf, X } from 'lucide-react';

const Marketplace = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const products = [
    { id: 1, name: "Fresh Red Tomatoes", category: "Vegetables", price: 45, location: "Kollam", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=1000" },
    { id: 2, name: "Organic Bananas", category: "Fruits", price: 60, location: "Trivandrum", image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&q=80&w=1000" },
    { id: 3, name: "Tapioca (Kappa)", category: "Tubers", price: 30, location: "Kottayam", image: "https://5.imimg.com/data5/SELLER/Default/2021/9/CI/LA/XL/137278995/fresh-tapioca-roots.jpeg" },
    { id: 4, name: "Curry Leaves", category: "Vegetables", price: 20, location: "Nearby", image: "https://mangaalharvest.com/cdn/shop/products/Curryleaves.jpg?crop=center&height=2048&v=1595610614&width=2048" },
  ];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['All', 'Vegetables', 'Fruits', 'Tubers', 'Spices'];

  return (
    <div className="min-h-screen bg-[#FBFBF9] pb-20 font-['Inter']">
      
      {/* --- HEADER --- */}
      <div className="relative bg-emerald-950 pt-16 pb-24 px-6 overflow-hidden">
        {/* Background glow locked to the relative container */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
        
        {/* FIXED: Added mx-auto and max-w-7xl to keep text centered and width-constrained */}
        <div className="max-w-7xl mx-auto relative z-10 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center md:justify-start gap-2 mb-4"
          >
             {/* <div className="h-[2px] w-10 bg-emerald-500/50" /> */}
             <span className="text-emerald-400 font-bold tracking-[0.2em] text-[10px] uppercase">Marketplace</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-['Outfit'] text-4xl md:text-6xl font-black text-white mb-10 tracking-tight leading-none lg:max-w-3xl"
          >
            Find Fresh <span className="text-emerald-400">Local Produce</span>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl relative group mx-auto md:mx-0"
          >
            <input 
              type="text" 
              placeholder="Search items..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 text-white placeholder-emerald-300/40 focus:outline-none transition-all duration-500 shadow-2xl focus:bg-white/10"
            />
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-emerald-400 group-focus-within:text-emerald-600" size={24} />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white transition-colors">
                <X size={20} />
              </button>
            )}
          </motion.div>
        </div>
      </div>

      {/* --- CONTENT AREA --- */}
      {/* FIXED: Ensured px-6 for gutters and mx-auto for centering */}
      <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
        
        {/* --- CATEGORY FILTER --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/90 backdrop-blur-md p-3 rounded-[2rem] shadow-xl border border-stone-100 mb-12 flex flex-wrap justify-center md:justify-start gap-2"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all duration-300 active:scale-95 ${
                selectedCategory === cat 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
                  : 'text-stone-500 hover:bg-stone-50 hover:text-emerald-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* --- PRODUCT GRID --- */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-[3rem] py-20 text-center border border-dashed border-stone-200"
            >
              <div className="bg-stone-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Leaf className="text-stone-300" size={40} />
              </div>
              <h3 className="font-['Outfit'] text-2xl font-bold text-stone-800 mb-2">No Items Found</h3>
              <p className="text-stone-500 mb-4">Try adjusting your search or category filters.</p>
              <button 
                onClick={() => {setSearchTerm(''); setSelectedCategory('All');}} 
                className="mt-2 text-emerald-600 font-bold hover:underline"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Marketplace;