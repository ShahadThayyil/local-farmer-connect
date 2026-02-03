import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Mail, Lock, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    // 1. Get stored credentials from LocalStorage
    const storedUser = JSON.parse(localStorage.getItem('userCredentials'));

    // 2. Check if credentials match
    if (storedUser && storedUser.email === email && storedUser.password === password) {
      // 3. Create a session to mark user as logged in
      localStorage.setItem('isLoggedIn', 'true');
      
      // Dispatch a storage event so the Navbar updates immediately
      window.dispatchEvent(new Event('storage'));
      
      navigate('/'); // Redirect to Home
    } else {
      alert("Invalid email or password. Please try again or Sign up.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] md:h-[calc(100vh-80px)] bg-[#FBFBF9] font-['Inter'] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      <div className="w-full max-w-[1100px] h-full max-h-[650px] bg-white rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100 flex flex-col md:flex-row overflow-hidden">
        
        {/* LEFT SIDE: THEMED VISUAL */}
        <div className="hidden lg:flex w-5/12 bg-emerald-950 relative p-10 flex-col justify-between overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-[100px] opacity-20 -mr-20 -mt-20" />
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
            <div className="flex items-center gap-2 mb-6 text-white font-['Outfit'] font-bold text-xl">
              <div className="bg-emerald-600 p-2 rounded-xl shadow-lg"><Leaf size={20} /></div> FarmConnect
            </div>
            <h2 className="font-['Outfit'] text-3xl font-black text-white leading-tight mb-4">Empowering <br /><span className="text-emerald-400">Local Farmers.</span></h2>
            <p className="text-emerald-100/70 text-[13px] font-medium leading-relaxed">Connect directly with nearby buyers and reduce food wastage through simple web technology.</p>
          </motion.div>
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-3 text-emerald-400 text-[10px] font-black uppercase tracking-widest"><ShieldCheck size={16} /> Verified Farmer Network</div>
            <div className="flex items-center gap-3 text-emerald-400 text-[10px] font-black uppercase tracking-widest"><Globe size={16} /> Hyper-Local Connection</div>
          </div>
        </div>

        {/* RIGHT SIDE: LOGIN FORM */}
        <div className="flex-grow p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full mx-auto">
            <div className="mb-8 text-center lg:text-left">
              <h1 className="font-['Outfit'] text-3xl font-black text-stone-900 mb-2">Welcome Back</h1>
              <p className="text-stone-500 text-sm font-medium">Log in to manage your harvest and listings.</p>
            </div>

            <form className="space-y-4" onSubmit={handleLogin}>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="farmer@example.com" 
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-stone-50 border-transparent focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-stone-900 text-sm placeholder-stone-300" 
                  />
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-emerald-600" size={18} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center px-1">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Password</label>
                  <Link to="#" className="text-[10px] font-bold text-emerald-600 hover:underline">Forgot?</Link>
                </div>
                <div className="relative group">
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••" 
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-stone-50 border-transparent focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-stone-900 text-sm" 
                  />
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-emerald-600" size={18} />
                </div>
              </div>

              <button type="submit" className="w-full bg-stone-900 hover:bg-emerald-600 text-white font-black py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 group mt-4">
                Login to Dashboard <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-stone-50 text-center">
              <p className="text-[13px] font-medium text-stone-500">New to FarmConnect? <Link to="/signup" className="text-emerald-600 font-black hover:underline">Create Farmer Account</Link></p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;