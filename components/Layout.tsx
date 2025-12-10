import React from 'react';
import { ShoppingBag, Menu, X, Search, Instagram, Facebook, Twitter, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const { itemCount, setIsOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Catalog', path: '/catalog' },
    { name: 'About', path: '/about' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-stone-800">
      {/* Promo Banner */}
      <div className="bg-stone-900 text-stone-100 text-xs text-center py-2 tracking-widest uppercase">
        Free shipping on orders over $500 • Worldwide Delivery
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-stone-100">
        <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-stone-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="text-2xl font-serif italic font-bold tracking-tight text-stone-900">
            Lumina.
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-brand-600 ${
                  location.pathname === link.path ? 'text-brand-600' : 'text-stone-500'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 text-stone-500 hover:text-stone-800 transition-colors hidden sm:block">
              <Search size={20} />
            </button>
            <button className="relative p-2 text-stone-500 hover:text-brand-600 transition-colors" onClick={() => setIsOpen(true)}>
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-brand-600 text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <nav className="md:hidden bg-white border-t border-stone-100 p-4 flex flex-col gap-4 shadow-lg absolute w-full">
             {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-stone-600 font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-300 py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-serif italic text-white">Lumina.</h3>
            <p className="text-sm text-stone-400 max-w-xs leading-relaxed">
              Curating the finest modern furniture and decor for the contemporary home. Designed for living, crafted for life.
            </p>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 uppercase text-xs tracking-wider">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/catalog" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/catalog" className="hover:text-white transition-colors">Furniture</Link></li>
              <li><Link to="/catalog" className="hover:text-white transition-colors">Lighting</Link></li>
              <li><Link to="/catalog" className="hover:text-white transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 uppercase text-xs tracking-wider">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4 uppercase text-xs tracking-wider">Stay Connected</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="hover:text-brand-500 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-brand-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-brand-500 transition-colors"><Twitter size={20} /></a>
            </div>
            <p className="text-xs text-stone-500">© 2024 Lumina Store Demo. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;