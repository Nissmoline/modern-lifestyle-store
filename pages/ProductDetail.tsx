import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Truck, Shield, ArrowLeft, Plus, Minus } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif mb-4">Product Not Found</h2>
          <button onClick={() => navigate('/catalog')} className="text-brand-600 hover:underline">
            Back to Catalog
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for(let i=0; i<qty; i++) {
        addToCart(product);
    }
  };

  return (
    <div className="bg-white min-h-screen py-8 animate-fade-in">
      <div className="container mx-auto px-4 md:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-stone-500 hover:text-stone-900 mb-8 text-sm group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-[4/5] bg-stone-100 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Demo Thumbnails - reusing same image for demo */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-stone-100 cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
                    <img src={product.image} className="w-full h-full object-cover" alt="" />
                </div>
              ))}
            </div>
          </div>

          {/* Details */}
          <div className="py-4">
            <div className="mb-2 text-brand-600 font-medium text-sm">{product.category}</div>
            <h1 className="text-3xl md:text-5xl font-serif italic text-stone-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-2xl text-stone-900">${product.price}</span>
              <div className="h-4 w-px bg-stone-300"></div>
              <div className="flex gap-1 text-yellow-500 text-sm">
                {'★'.repeat(Math.round(product.rating))}
                <span className="text-stone-300">{'★'.repeat(5 - Math.round(product.rating))}</span>
              </div>
              <span className="text-stone-400 text-sm">(12 reviews)</span>
            </div>

            <p className="text-stone-600 leading-relaxed mb-8 text-lg">
              {product.details}
            </p>

            <div className="space-y-6 border-t border-b border-stone-100 py-8 mb-8">
              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-stone-900 font-medium">Quantity</span>
                <div className="flex items-center border border-stone-200">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="p-3 hover:bg-stone-50 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-medium">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="p-3 hover:bg-stone-50 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Add Button */}
              <button
                onClick={handleAddToCart}
                className="w-full bg-stone-900 text-white py-4 font-medium hover:bg-brand-600 transition-colors"
              >
                Add to Cart - ${(product.price * qty).toFixed(2)}
              </button>
            </div>

            <div className="space-y-4 text-sm text-stone-500">
               <div className="flex items-center gap-3">
                 <Truck size={20} className="text-stone-400" />
                 <span>Free shipping worldwide on orders over $500</span>
               </div>
               <div className="flex items-center gap-3">
                 <Shield size={20} className="text-stone-400" />
                 <span>2 year extended warranty included</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
