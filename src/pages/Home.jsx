import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShoppingBag, 
  ArrowRight, 
  Leaf, 
  MapPin, 
  Zap, 
  ShieldCheck, 
  Users 
} from 'lucide-react';

const Home = () => {
  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const stagger = {
    animate: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="min-h-screen bg-[#FBFBF9] font-['Inter'] overflow-x-hidden pt-4">
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center ">
        {/* Modern Background: Organic Blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-emerald-100 rounded-full blur-[120px] opacity-60 animate-pulse" />
        <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-orange-50 rounded-full blur-[100px] opacity-50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          
          <motion.div 
            initial="initial"
            animate="animate"
            variants={stagger}
            className="text-left"
          >
            
            <motion.h1 variants={fadeInUp} className="font-['Outfit'] text-5xl md:text-7xl font-black text-stone-900 leading-[1.1] mb-6">
              Taste the <span className="text-emerald-600">Freshness</span> of Your Neighborhood.
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-stone-600 mb-10 max-w-lg leading-relaxed">
              Skip the supermarket aisles. Connect with local farmers to get produce harvested just hours ago.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link 
                to="/marketplace" 
                className="group bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-emerald-200 flex items-center gap-2"
              >
                <ShoppingBag size={20} />
                Explore Market
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/add-produce" 
                className="bg-white border border-stone-200 text-stone-900 hover:bg-stone-50 px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-sm"
              >
                Become a Seller
              </Link>
            </motion.div>
          </motion.div>

          {/* Hero Image / Composition */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=1000" 
                alt="Fresh Produce" 
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Floating Card UI */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -bottom-6 -left-6 z-20 bg-white/90 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50 max-w-[220px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-orange-100 p-2 rounded-lg">
                  <MapPin size={20} className="text-orange-600" />
                </div>
                <span className="font-bold text-stone-800">Near You</span>
              </div>
              <p className="text-sm text-stone-500">34 Farmers active in Kollam right now.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- FEATURES SECTION (Modern Layout) --- */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-['Outfit'] text-4xl font-black text-stone-900 mb-4">Why FarmConnect?</h2>
           <p className="text-stone-500">We are rebuilding the link between those who grow food and those who eat it. </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                icon: <Zap className="text-emerald-600" />, 
                title: "Ultra-Fresh", 
                desc: "Produce goes from soil to your kitchen in under 12 hours. No cold storage. ",
                color: "bg-emerald-50"
              },
              { 
                icon: <ShieldCheck className="text-orange-600" />, 
                title: "Direct Trust", 
                desc: "Talk to your farmer. Know exactly how your food was grown. ",
                color: "bg-orange-50"
              },
              { 
                icon: <Users className="text-blue-600" />, 
                title: "Community First", 
                desc: "Every purchase keeps money within your local Kerala economy. ",
                color: "bg-blue-50"
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="font-['Outfit'] text-2xl font-bold text-stone-900 mb-3">{feature.title}</h3>
                <p className="text-stone-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto bg-emerald-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-800 rounded-full blur-[80px] opacity-50" />
          
          <div className="relative z-10">
            <h2 className="font-['Outfit'] text-4xl md:text-5xl font-black text-white mb-6">Ready to support your local farmers?</h2>
            <p className="text-emerald-100 text-lg mb-10 max-w-xl mx-auto">
              Join thousands of neighbors in Kerala buying fresh and selling local.
            </p>
            <Link 
              to="/marketplace" 
              className="inline-block bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-2xl font-black text-xl transition-all shadow-xl shadow-orange-900/20 active:scale-95"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;