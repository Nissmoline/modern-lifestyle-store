import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import { MOCK_PRODUCTS } from '../constants';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const featuredProducts = MOCK_PRODUCTS.slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000"
            alt="Hero Interior"
            className="w-full h-full object-cover brightness-[0.85]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 to-transparent flex items-center justify-center text-center px-4">
          <div className="max-w-3xl space-y-6">
            <span className="inline-block py-1 px-3 border border-white/30 text-white text-xs tracking-[0.2em] uppercase backdrop-blur-md">
              Spring Collection 2024
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif italic text-white leading-tight">
              Design for the <br/> <span className="not-italic font-light">Art of Living</span>
            </h1>
            <p className="text-stone-200 text-lg md:text-xl font-light max-w-xl mx-auto leading-relaxed">
              Curated furniture and decor pieces that bring warmth, style, and sophistication to your personal sanctuary.
            </p>
            <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/catalog" className="bg-white text-stone-900 px-8 py-4 font-medium hover:bg-brand-500 hover:text-white transition-colors duration-300">
                Shop Collection
              </Link>
              <Link to="/about" className="bg-transparent border border-white text-white px-8 py-4 font-medium hover:bg-white hover:text-stone-900 transition-colors duration-300">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4 md:px-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Truck, title: "Free Worldwide Shipping", desc: "On all orders over $500" },
                { icon: ShieldCheck, title: "2-Year Warranty", desc: "Quality assurance on every piece" },
                { icon: RefreshCw, title: "30-Day Returns", desc: "Hassle-free return policy" }
              ].map((feature, idx) => (
                <div key={idx} className="flex flex-col items-center text-center p-6 space-y-3">
                  <feature.icon size={32} className="text-brand-600 mb-2" />
                  <h3 className="font-serif text-lg text-stone-900 italic">{feature.title}</h3>
                  <p className="text-stone-500 text-sm">{feature.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif italic text-stone-900 mb-3">Trending Now</h2>
              <p className="text-stone-500">Discover what everyone is talking about this week.</p>
            </div>
            <Link to="/catalog" className="hidden md:flex items-center gap-2 text-stone-900 border-b border-stone-900 pb-1 hover:text-brand-600 hover:border-brand-600 transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

           <div className="mt-12 text-center md:hidden">
              <Link to="/catalog" className="inline-flex items-center gap-2 text-stone-900 font-medium">
                View All Products <ArrowRight size={16} />
              </Link>
           </div>
        </div>
      </section>

      {/* Editorial/Story */}
      <section className="py-24 bg-stone-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
           <svg viewBox="0 0 100 100" className="w-full h-full fill-current"><circle cx="50" cy="50" r="50"/></svg>
        </div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col md:flex-row items-center gap-16">
          <div className="w-full md:w-1/2">
             <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1000" className="w-full h-[500px] object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700" alt="Craftsmanship" />
          </div>
          <div className="w-full md:w-1/2 space-y-6">
             <span className="text-brand-500 uppercase tracking-widest text-xs font-bold">The Craft</span>
             <h2 className="text-4xl md:text-5xl font-serif italic leading-tight">Ethically sourced,<br/>masterfully crafted.</h2>
             <p className="text-stone-400 text-lg leading-relaxed">
               Every piece in our collection tells a story. From sustainable forestry to fair-trade artisanal partnerships, we ensure that beauty doesn't come at a cost to the planet.
             </p>
             <button className="text-white border-b border-white pb-1 hover:text-brand-500 hover:border-brand-500 transition-colors pt-4">
               Read our Sustainability Report
             </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
