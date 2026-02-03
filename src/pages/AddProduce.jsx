import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  IndianRupee, MapPin, Tag, Leaf, 
  PackageCheck, Camera, Info, X, UploadCloud, Trash2 
} from 'lucide-react';
import Swal from 'sweetalert2';

const AddProduce = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [preview, setPreview] = useState(null);
  const [listedProducts, setListedProducts] = useState([]);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Vegetables',
    price: '',
    unit: 'per Kilogram',
    location: '',
    description: ''
  });

  // Load products from localStorage on mount
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('myListedProduce')) || [];
    setListedProducts(saved);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // For localStorage demo, we convert image to Base64 string
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const newProduct = {
      ...formData,
      id: Date.now(),
      image: preview,
      date: new Date().toLocaleDateString()
    };

    // Save to LocalStorage
    const updatedList = [newProduct, ...listedProducts];
    localStorage.setItem('myListedProduce', JSON.stringify(updatedList));
    setListedProducts(updatedList);

    Swal.fire({
      title: 'Listing Live!',
      text: "Your product has been saved and is now visible.",
      icon: 'success',
      confirmButtonColor: '#059669',
    });

    // Reset Form
    setFormData({ name: '', category: 'Vegetables', price: '', unit: 'per Kilogram', location: '', description: '' });
    setPreview(null);
    setIsSubmitting(false);
  };

  const deleteProduct = (id) => {
    const updated = listedProducts.filter(p => p.id !== id);
    localStorage.setItem('myListedProduce', JSON.stringify(updated));
    setListedProducts(updated);
  };

  return (
    <div className="min-h-screen bg-[#FBFBF9] font-['Inter'] py-12 px-4">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* --- LEFT: FORM SECTION (8 Columns) --- */}
        <div className="xl:col-span-8 space-y-8">
          <div className="mb-8">
            <h1 className="font-['Outfit'] text-4xl font-black text-stone-900 tracking-tight">
              List Your <span className="text-emerald-600">Harvest</span>
            </h1>
            <p className="text-stone-500 font-medium mt-2">Create a new listing for the local marketplace.</p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Media Box */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-[2rem] border border-stone-100 p-4 shadow-sm h-full">
                <label className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-4 ml-2">Product Image</label>
                <div className="relative aspect-square rounded-[1.5rem] border-2 border-dashed border-stone-100 bg-stone-50 overflow-hidden flex items-center justify-center group transition-all hover:bg-emerald-50/50">
                  {preview ? (
                    <>
                      <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                      <button type="button" onClick={() => setPreview(null)} className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-lg text-red-500 hover:bg-red-500 hover:text-white transition-all"><X size={18} /></button>
                    </>
                  ) : (
                    <label className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
                      <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" required />
                      <UploadCloud className="text-emerald-600 mb-2" size={32} />
                      <p className="text-xs font-bold text-stone-900 uppercase">Upload Photo</p>
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* Fields Box */}
            <div className="lg:col-span-7 bg-white rounded-[2rem] border border-stone-100 p-8 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Name</label>
                  <input required name="name" value={formData.name} onChange={handleInputChange} type="text" placeholder="Produce Name" className="w-full px-5 py-3 rounded-xl bg-stone-50 border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-500/10 outline-none font-bold text-sm" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Category</label>
                  <select name="category" value={formData.category} onChange={handleInputChange} className="w-full px-5 py-3 rounded-xl bg-stone-50 border-transparent outline-none font-bold text-sm appearance-none">
                    <option>Vegetables</option><option>Fruits</option><option>Spices</option><option>Tubers</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Price (₹)</label>
                  <input required name="price" value={formData.price} onChange={handleInputChange} type="number" placeholder="0.00" className="w-full px-5 py-3 rounded-xl bg-stone-50 border-transparent outline-none font-bold text-sm" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Unit</label>
                  <select name="unit" value={formData.unit} onChange={handleInputChange} className="w-full px-5 py-3 rounded-xl bg-stone-50 border-transparent outline-none font-bold text-sm appearance-none">
                    <option>per Kilogram</option><option>per Bunch</option><option>per Piece</option>
                  </select>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <label className="text-[10px] font-black text-stone-400 uppercase tracking-widest ml-1">Location</label>
                  <input required name="location" value={formData.location} onChange={handleInputChange} type="text" placeholder="Collection Point" className="w-full px-5 py-3 rounded-xl bg-stone-50 border-transparent outline-none font-bold text-sm" />
                </div>
              </div>
              <button type="submit" disabled={isSubmitting} className="w-full bg-stone-900 hover:bg-emerald-600 text-white font-black py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50">
                <PackageCheck size={20} />
                {isSubmitting ? 'Processing...' : 'List Produce Now'}
              </button>
            </div>
          </form>
        </div>

        {/* --- RIGHT: LISTINGS SIDEBAR (4 Columns) --- */}
        <div className="xl:col-span-4 space-y-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-['Outfit'] text-xl font-bold text-stone-900">Your Live Listings</h2>
            <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
              {listedProducts.length} Items
            </span>
          </div>

          <div className="space-y-4 max-h-[700px] overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence>
              {listedProducts.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-stone-200">
                  <Leaf className="mx-auto text-stone-200 mb-4" size={40} />
                  <p className="text-stone-400 font-bold text-sm uppercase tracking-widest leading-relaxed">No products <br/>listed yet</p>
                </div>
              ) : (
                listedProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-white rounded-2xl border border-stone-100 p-3 shadow-sm hover:shadow-md transition-shadow group flex items-center gap-4"
                  >
                    <img src={product.image} alt="" className="w-20 h-20 rounded-xl object-cover" />
                    <div className="flex-grow">
                      <h4 className="font-bold text-stone-900 text-sm leading-tight mb-1">{product.name}</h4>
                      <p className="text-emerald-600 font-black text-sm">₹{product.price} <span className="text-[10px] text-stone-400 font-medium">/{product.unit.split(' ')[1]}</span></p>
                      <div className="flex items-center gap-1 text-stone-400 text-[10px] mt-1">
                        <MapPin size={10} /> {product.location}
                      </div>
                    </div>
                    <button onClick={() => deleteProduct(product.id)} className="p-2 text-stone-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100">
                      <Trash2 size={18} />
                    </button>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduce;