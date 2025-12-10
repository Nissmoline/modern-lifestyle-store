import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, Search } from 'lucide-react';
import { MOCK_PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';

const Catalog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2000]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [selectedCategory, priceRange, searchQuery]);

  return (
    <div className="bg-stone-50 min-h-screen py-12 animate-fade-in">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
          <div>
             <h1 className="text-4xl font-serif italic text-stone-900 mb-2">Collection</h1>
             <p className="text-stone-500">
               {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'} found
             </p>
          </div>
          
          <div className="mt-6 md:mt-0 flex gap-4 w-full md:w-auto">
             <div className="relative flex-1 md:w-64">
               <input
                 type="text"
                 placeholder="Search products..."
                 className="w-full pl-10 pr-4 py-2 bg-white border border-stone-200 focus:outline-none focus:border-stone-900 transition-colors"
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
               />
               <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
             </div>
             <button
              onClick={() => setShowFilters(!showFilters)}
              className={`md:hidden p-2 border border-stone-200 bg-white ${showFilters ? 'bg-stone-900 text-white' : ''}`}
             >
               <SlidersHorizontal size={20} />
             </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className={`w-full md:w-64 space-y-8 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div>
              <h3 className="font-medium text-stone-900 mb-4 uppercase text-xs tracking-wider">Category</h3>
              <div className="space-y-2">
                {CATEGORIES.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`block w-full text-left text-sm py-1 transition-colors ${
                      selectedCategory === category
                        ? 'text-brand-600 font-medium translate-x-1'
                        : 'text-stone-500 hover:text-stone-900'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-medium text-stone-900 mb-4 uppercase text-xs tracking-wider">Price Range</h3>
              <div className="space-y-4">
                 <div className="flex items-center justify-between text-sm text-stone-500">
                   <span>${priceRange[0]}</span>
                   <span>${priceRange[1]}</span>
                 </div>
                 <input
                   type="range"
                   min="0"
                   max="2000"
                   step="50"
                   value={priceRange[1]}
                   onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                   className="w-full h-1 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-stone-900"
                 />
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="h-96 flex flex-col items-center justify-center text-stone-400 border border-dashed border-stone-200">
                <p>No products match your criteria.</p>
                <button
                  onClick={() => {setSelectedCategory('All'); setPriceRange([0, 2000]); setSearchQuery('');}}
                  className="mt-4 text-brand-600 hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Catalog;
