import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-stone-100 group font-['Inter']">
      
      {/* Product Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-bold text-emerald-800 uppercase tracking-wide">
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-['Outfit'] font-bold text-lg text-gray-900 leading-tight">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
              <MapPin size={14} className="text-emerald-600" />
              {product.location}
            </p>
          </div>
          <div className="text-right">
            <p className="font-['Outfit'] font-bold text-lg text-emerald-600">
              ₹{product.price}
            </p>
            <p className="text-xs text-gray-400">per kg</p>
          </div>
        </div>

        {/* Action Button */}
        <Link 
          to={`/product/${product.id}`}
          className="mt-4 w-full flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 py-2 rounded-lg font-medium transition-all"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;