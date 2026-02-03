import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Phone, ArrowLeft, MapPin, User, ShieldCheck, 
  MessageCircle, Clock, Info, ChevronRight, Tag,
  Truck, Award, Leaf
} from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const storedProduce = JSON.parse(localStorage.getItem('myListedProduce')) || [];
    const foundProduct = storedProduce.find(p => p.id.toString() === id);

    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      const defaultProducts = [
        { id: "1", name: "Fresh Red Tomatoes", description: "Organically grown in Kollam. No pesticides used. Perfect for salads and curries.", price: 45, farmer: "Raju Pillai", location: "Kollam", image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=1000", harvested: "4 hours ago", category: "Vegetables" },
        { id: "2", name: "Organic Bananas", description: "Sweet and natural Kerala bananas.", price: 60, farmer: "Soman K.", location: "Trivandrum", image: "https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&q=80&w=1000", harvested: "Yesterday", category: "Fruits" },
      ];
      setProduct(defaultProducts.find(p => p.id === id));
    }
  }, [id]);

  if (!product) return <div className="h-screen flex items-center justify-center font-bold text-emerald-900">Loading Freshness...</div>;

  return (
    <div className="min-h-screen bg-stone-50 font-['Inter'] pb-20">
      {/* Top Navigation Bar - Sticky on Mobile */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200 lg:bg-transparent lg:border-none lg:relative">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link to="/marketplace" className="inline-flex items-center gap-2 text-stone-600 hover:text-emerald-700 font-semibold transition-colors">
            <ArrowLeft size={20} />
            <span className="hidden lg:inline">Back to Marketplace</span>
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 lg:mt-8">
        <div className="flex flex-col lg:flex-row gap-10 lg:items-start">
          
          {/* --- IMAGE SECTION --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full lg:w-1/2"
          >
            <div className="aspect-square lg:aspect-[4/5] rounded-xl overflow-hidden shadow-sm border border-stone-200 bg-white">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* --- DETAILS SECTION --- */}
          <div className="w-full lg:w-1/2 space-y-8">
            <header className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md">
                  {product.category}
                </span>
                <span className="flex items-center gap-1 text-blue-600 text-[10px] font-black uppercase tracking-widest">
                  <ShieldCheck size={14} /> Verified Harvest
                </span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-['Outfit'] font-black text-stone-900 leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-emerald-600">₹{product.price}</span>
                <span className="text-stone-400 font-bold">/ per kg</span>
              </div>
            </header>

            {/* Quick Feature Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 bg-white border border-stone-100 rounded-xl shadow-sm">
                <Clock className="text-orange-500" size={20} />
                <div>
                  <p className="text-[10px] uppercase font-bold text-stone-400">Harvested</p>
                  <p className="text-sm font-bold text-stone-800">{product.harvested}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-white border border-stone-100 rounded-xl shadow-sm">
                <MapPin className="text-blue-500" size={20} />
                <div>
                  <p className="text-[10px] uppercase font-bold text-stone-400">Location</p>
                  <p className="text-sm font-bold text-stone-800">{product.location}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <section className="space-y-3">
              <h3 className="font-bold text-stone-900 flex items-center gap-2">
                <Info size={18} className="text-emerald-600" />
                Description
              </h3>
              <p className="text-stone-600 leading-relaxed">
                {product.description}
              </p>
            </section>

            {/* Farmer Card */}
            <section className="p-6 bg-white border border-stone-200 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-stone-100 rounded-lg flex items-center justify-center text-stone-400">
                  <User size={24} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">Listed by Farmer</p>
                  <h4 className="text-lg font-bold text-stone-900">{product.farmer}</h4>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-orange-500 font-bold">
                  <Award size={16} /> 4.9
                </div>
                <p className="text-[10px] text-stone-400 font-medium">Top Rated</p>
              </div>
            </section>

            {/* Desktop Action Buttons (Floating look but integrated) */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => window.location.href = `tel:${product.phone || "0000000000"}`}
                className="flex-1 flex items-center justify-center gap-2 bg-stone-900 text-white py-4 rounded-xl font-bold hover:bg-black transition-all active:scale-95"
              >
                <Phone size={18} />
                Call Farmer
              </button>
              <button 
                onClick={() => window.location.href = `https://wa.me/${product.phone || "0000000000"}`}
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all active:scale-95 shadow-lg shadow-emerald-100"
              >
                <MessageCircle size={18} />
                WhatsApp
              </button>
            </div>

            {/* Trust Badges - Desktop Only expansion */}
            <div className="hidden lg:grid grid-cols-3 gap-4 pt-6 border-t border-stone-200">
              <div className="text-center">
                <Leaf size={20} className="mx-auto text-emerald-500 mb-1" />
                <p className="text-[10px] font-bold text-stone-500 uppercase">100% Organic</p>
              </div>
              <div className="text-center">
                <Truck size={20} className="mx-auto text-emerald-500 mb-1" />
                <p className="text-[10px] font-bold text-stone-500 uppercase">Farm Pickup</p>
              </div>
              <div className="text-center">
                <ShieldCheck size={20} className="mx-auto text-emerald-500 mb-1" />
                <p className="text-[10px] font-bold text-stone-500 uppercase">Safe Payment</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetails;