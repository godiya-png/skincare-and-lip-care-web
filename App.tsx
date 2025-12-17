
import React, { useState, useEffect } from 'react';
import { User, Product, CartItem } from './types';
import { PRODUCTS } from './constants';
import AuthForm from './components/AuthForm';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import CartModal from './components/CartModal';
import { motion, AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | 'skincare' | 'lipcare'>('all');

  useEffect(() => {
    const savedUser = localStorage.getItem('vv_user');
    if (savedUser) setUser(JSON.parse(savedUser));
    const savedCart = localStorage.getItem('vv_cart');
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('vv_user', JSON.stringify(user));
    else localStorage.removeItem('vv_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('vv_cart', JSON.stringify(cart));
  }, [cart]);

  const handleAuth = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const filteredProducts = activeCategory === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col selection:bg-burgundy/20">
      <AnimatePresence mode="wait">
        {!user ? (
          <motion.div 
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
          >
            <AuthForm onAuth={handleAuth} />
          </motion.div>
        ) : (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 100 }}
          >
            <Navbar 
              user={user} 
              onLogout={handleLogout} 
              onOpenCart={() => setIsCartOpen(true)}
              cartCount={cart.reduce((s, i) => s + i.quantity, 0)}
            />

            <main className="flex-grow">
              {/* Hero Section */}
              <section className="relative h-[70vh] flex items-center overflow-hidden bg-burgundy">
                <div className="absolute inset-0 z-0">
                  <motion.img 
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.4 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    src="https://images.unsplash.com/photo-1556229162-5c63ed9c4ffb?q=80&w=2000&auto=format&fit=crop" 
                    alt="Hero Background"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-burgundy via-burgundy/80 to-transparent" />
                </div>
                
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="max-w-2xl">
                    <motion.span 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="inline-block px-4 py-1 rounded-full bg-blonde-gold/20 text-blonde-gold text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur"
                    >
                      New Summer Essentials
                    </motion.span>
                    <motion.h1 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
                    >
                      Radiance <br/>
                      <span className="text-blonde-gold italic font-light">Defined by Nature</span>
                    </motion.h1>
                    <motion.p 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="text-lg text-white/80 font-light mb-10 max-w-lg leading-relaxed"
                    >
                      Experience the fusion of high-performance botanical science and luxurious burgundy velvet aesthetics. Tailored for your unique glow.
                    </motion.p>
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                      className="flex space-x-4"
                    >
                      <button 
                        onClick={() => setActiveCategory('skincare')}
                        className="px-8 py-4 bg-blonde-gold text-burgundy font-bold rounded-full hover:bg-white transition-all shadow-xl transform active:scale-95"
                      >
                        Shop Skincare
                      </button>
                      <button 
                        onClick={() => setActiveCategory('lipcare')}
                        className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-burgundy transition-all transform active:scale-95"
                      >
                        Explore Lipcare
                      </button>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* Categories / Filter Section */}
              <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
                    <