import React from 'react';
import { HashRouter, Routes, Route, ScrollRestoration } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Layout from './components/Layout';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';

// A simple wrapper to handle scroll to top on route change
const ScrollToTop = () => {
    // In HashRouter, standard ScrollRestoration might behave differently depending on browser
    // This is a manual safeguard
    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return null;
}

const App = () => {
  return (
    <HashRouter>
        <CartProvider>
            <Layout>
                <CartDrawer />
                <Routes>
                    <Route path="/" element={<><ScrollToTop/><Home /></>} />
                    <Route path="/catalog" element={<><ScrollToTop/><Catalog /></>} />
                    <Route path="/product/:id" element={<><ScrollToTop/><ProductDetail /></>} />
                    <Route path="/checkout" element={<><ScrollToTop/><Checkout /></>} />
                    <Route path="/about" element={<div className="h-screen flex items-center justify-center font-serif italic text-2xl">About Page (Demo)</div>} />
                </Routes>
            </Layout>
        </CartProvider>
    </HashRouter>
  );
};

export default App;
