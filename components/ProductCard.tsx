import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = React.useState(false);

  return (
    <div
      className="group relative bg-white rounded-none md:rounded-lg overflow-hidden border border-transparent hover:border-stone-100 hover:shadow-xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
        <Link to={`/product/${product.id}`}>
            <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            />
        </Link>

        {/* Badges */}
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-stone-900 text-[10px] font-bold uppercase tracking-wider px-2 py-1">
            New
          </span>
        )}

        {/* Quick Actions Overlay - Desktop */}
        <div className={`absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex gap-2`}>
           <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-stone-900 text-white py-3 text-sm font-medium hover:bg-brand-600 transition-colors flex items-center justify-center gap-2"
           >
             <Plus size={16} /> Add to Cart
           </button>
        </div>
         <button className="absolute top-3 right-3 p-2 bg-white/80 rounded-full text-stone-400 hover:text-red-500 hover:bg-white transition-all opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0">
            <Heart size={18} />
         </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="text-xs text-stone-500 mb-1">{product.category}</div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-medium text-stone-900 mb-1 hover:text-brand-600 transition-colors truncate">{product.name}</h3>
        </Link>
        <div className="flex items-center justify-between mt-2">
          <span className="font-serif italic text-lg text-stone-800">${product.price}</span>
          <div className="flex gap-0.5 text-yellow-500 text-xs">
            {'★'.repeat(Math.round(product.rating))}
            <span className="text-stone-300">{'★'.repeat(5 - Math.round(product.rating))}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
