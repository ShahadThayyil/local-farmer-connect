import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Leaf, Mail, Lock, User, MapPin, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import Swal from 'sweetalert2'; // Modern popup library

const Signup = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    fullName: '',
    location: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    // 1. Validation check
    if (!formData.fullName || !formData.email || !formData.password) {
      Swal.fire({
        title: 'Error!',
        text: 'Please fill in all required fields.',
        icon: 'error',
        confirmButtonColor: '#059669', // Emerald-600
      });
      return;
    }

    try {
      // 2. Save to Local Storage
      // We use a unique key to avoid overwriting other data
      localStorage.setItem('userCredentials', JSON.stringify(formData));

      // 3. Success Popup
      Swal.fire({
        title: 'Registration Successful!',
        text: `Welcome to FarmConnect, ${formData.fullName}! Your account has been created.`,
        icon: 'success',
        timer: 3000,
        timerProgressBar: true,
        showConfirmButton: false,
        willClose: () => {
          // 4. Redirect after popup closes
          navigate('/login');
        }
      });
    } catch (error) {
      console.error("Storage Error:", error);
      Swal.fire({
        title: 'Storage Error',
        text: 'Could not save your data. Please check your browser settings.',
        icon: 'error'
      });
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] md:h-[calc(100vh-80px)] bg-[#FBFBF9] font-['Inter'] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
      <div className="w-full max-w-[1100px] h-full max-h-[700px] bg-white rounded-[2.5rem] shadow-xl shadow-stone-200/50 border border-stone-100 flex flex-col md:flex-row overflow-hidden">
        
        {/* --- LEFT SIDE: THEMED VISUAL --- */}
        <div className="hidden lg:flex w-5/12 bg-emerald-950 relative p-10 flex-col justify-between overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-[100px] opacity-20 -mr-20 -mt-20" />
          
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-emerald-600 p-2 rounded-xl shadow-lg">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <span className="font-['Outfit'] font-bold text-xl text-white tracking-tight">FarmConnect</span>
            </div>
            <h2 className="font-['Outfit'] text-3xl font-black text-white leading-tight mb-4">
              Start Your <br /> <span className="text-emerald-400">Digital Harvest.</span>
            </h2>
            <p className="text-emerald-100/70 text-[13px] font-medium leading-relaxed">
              Join the movement to reduce food wastage. Sell fresh produce directly to your neighborhood.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="relative z-10 space-y-3">
            <div className="flex items-center gap-3 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              <Sparkles size={16} /> Free Lifetime Listing
            </div>
            <div className="flex items-center gap-3 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck size={16} /> Community Trusted
            </div>
          </motion.div>
        </div>

        {/* --- RIGHT SIDE: SIGNUP FORM --- */}
        <div className="flex-grow p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-md w-full mx-auto">
            <div className="mb-8 text-center lg:text-left">
              <h1 className="font-['Outfit'] text-3xl font-black text-stone-900 mb-2">Create Account</h1>
              <p className="text-stone-500 text-sm font-medium">Join our network of verified local farmers.</p>
            </div>

            <form className="space-y-4" onSubmit={handleSignup}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative group">
                    <input 
                      type="text" 
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your Name" 
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-stone-50 border-transparent focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-stone-900 text-xs" 
                    />
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-emerald-600 transition-colors" size={16} />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Location</label>
                  <div className="relative group">
                    <input 
                      type="text" 
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g. Aluva" 
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-stone-50 border-transparent focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-stone-900 text-xs" 
                    />
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-emerald-600 transition-colors" size={16} />
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="farmer@example.com" 
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-stone-50 border-transparent focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-stone-900 text-sm placeholder-stone-300" 
                  />
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-emerald-600 transition-colors" size={18} />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Password</label>
                <div className="relative group">
                  <input 
                    type="password" 
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••" 
                    className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-stone-50 border-transparent focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all font-bold text-stone-900 text-sm placeholder-stone-300" 
                  />
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-300 group-focus-within:text-emerald-600 transition-colors" size={18} />
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-stone-900 hover:bg-emerald-600 text-white font-black py-4 rounded-2xl shadow-xl shadow-stone-200 transition-all flex items-center justify-center gap-3 active:scale-95 group mt-4"
              >
                Register as Farmer
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-stone-50 text-center">
              <p className="text-[13px] font-medium text-stone-500">
                Already have an account?{' '}
                <Link to="/login" className="text-emerald-600 font-black hover:underline underline-offset-4">
                  Login here
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Signup;