import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Leaf, UserCircle, ChevronRight, UserPlus, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // REAL AUTHENTICATION STATE FROM LOCALSTORAGE
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');

  useEffect(() => {
    // Function to check login status
    const checkLoginStatus = () => {
      setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
    };

    // Listen for storage changes or custom events
    window.addEventListener('storage', checkLoginStatus);
    
    return () => {
      window.removeEventListener('storage', checkLoginStatus);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/login');
  };

  useEffect(() => { setIsOpen(false); }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Marketplace', path: '/marketplace' },
  ];

  // Conditional Logic: Show "Sell Produce" ONLY if logged in
  const authLinks = isLoggedIn 
    ? [{ name: 'Sell Produce', path: '/add-produce', isButton: true }] 
    : [];

  const allLinks = [...navLinks, ...authLinks];
  const isActive = (path) => location.pathname === path;

  // --- Animation Variants ---
  const menuVariants = {
    closed: { opacity: 0, height: 0, transition: { duration: 0.3, when: "afterChildren" } },
    opened: { opacity: 1, height: "auto", transition: { duration: 0.4, staggerChildren: 0.1 } }
  };
  const linkVariants = { closed: { x: -20, opacity: 0 }, opened: { x: 0, opacity: 1 } };

  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-[100] border-b border-stone-100 font-['Inter']">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2 group transition-transform active:scale-95">
            <motion.div whileHover={{ rotate: 12 }} className="bg-emerald-600 p-2 rounded-xl shadow-lg shadow-emerald-200">
              <Leaf className="h-6 w-6 text-white" />
            </motion.div>
            <span className="font-['Outfit'] font-bold text-2xl text-stone-900 tracking-tight">Farm<span className="text-emerald-600">Connect</span></span>
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-1">
            {allLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={link.isButton 
                  ? "ml-4 bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow-md active:scale-95"
                  : `px-4 py-2 rounded-lg font-medium transition-all ${isActive(link.path) ? 'text-emerald-600 bg-emerald-50' : 'text-stone-600 hover:text-emerald-600 hover:bg-stone-50'}`
                }
              >
                {link.name}
              </Link>
            ))}
            
            <div className="h-6 w-px bg-stone-200 mx-4" />
            
            {!isLoggedIn ? (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="flex items-center gap-2 text-stone-700 font-semibold hover:text-emerald-600 transition-colors">
                  <UserCircle className="w-5 h-5 text-stone-400" /> Login
                </Link>
                <Link to="/signup" className="flex items-center gap-2 text-emerald-600 font-bold hover:text-emerald-700 transition-colors border border-emerald-100 px-4 py-2 rounded-xl bg-emerald-50/50">
                  <UserPlus className="w-4 h-4" /> Join
                </Link>
              </div>
            ) : (
              <button onClick={handleLogout} className="flex items-center gap-2 text-stone-500 font-semibold hover:text-red-500 transition-colors group">
                <LogOut className="w-5 h-5 group-hover:translate-x-1 transition-transform" /> Logout
              </button>
            )}
          </div>

          {/* MOBILE TOGGLE */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2.5 rounded-2xl bg-stone-50 text-stone-900 active:scale-90 transition-all">
              <motion.div animate={{ rotate: isOpen ? 90 : 0 }}>{isOpen ? <X size={24} /> : <Menu size={24} />}</motion.div>
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div initial="closed" animate="opened" exit="closed" variants={menuVariants} className="md:hidden overflow-hidden bg-white border-b border-stone-100 shadow-2xl">
            <div className="px-6 py-8 space-y-4">
              {allLinks.map((link) => (
                <motion.div key={link.name} variants={linkVariants}>
                  <Link
                    to={link.path}
                    className={`flex items-center justify-between px-5 py-4 rounded-2xl text-lg font-bold transition-all ${link.isButton ? 'bg-emerald-600 text-white shadow-xl mt-4 justify-center' : isActive(link.path) ? 'bg-emerald-50 text-emerald-600' : 'text-stone-700 active:bg-stone-50'}`}
                  >
                    <span>{link.name}</span>
                    {!link.isButton && <ChevronRight size={18} className="text-stone-300" />}
                  </Link>
                </motion.div>
              ))}
              
              {!isLoggedIn && (
                <motion.div variants={linkVariants} className="pt-6 mt-2 border-t border-stone-100 grid grid-cols-2 gap-4">
                  <Link to="/login" className="flex items-center justify-center gap-2 py-4 bg-stone-50 text-stone-600 font-bold rounded-2xl border border-stone-100"><UserCircle size={20} /> Login</Link>
                  <Link to="/signup" className="flex items-center justify-center gap-2 py-4 bg-emerald-50 text-emerald-600 font-bold rounded-2xl border border-emerald-100"><UserPlus size={20} /> Sign Up</Link>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;