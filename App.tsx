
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
    const savedUser = localStorage.getItem('vv_user_session');
    const savedCart = localStorage.getItem('vv_cart_data');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedCart) setCart(JSON.parse(savedCart));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('vv_user_session', JSON.stringify(user));
    else localStorage.removeItem('vv_user_session');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('vv_cart_data', JSON.stringify(cart));
  }, [cart]);

  const handleAuth = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    localStorage.clear();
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
              <section className="relative h-[80vh] flex items-center overflow-hidden bg-burgundy">
                <div className="absolute inset-0 z-0">
                  <motion.img 
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.3 }}
                    transition={{ duration: 2 }}
                    src="https://images.unsplash.com/photo-1556229162-5c63ed9c4ffb?q=80&w=2000&auto=format&fit=crop" 
                    alt="Hero"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-burgundy via-burgundy/80 to-transparent" />
                </div>
                
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="max-w-2xl"
                  >
                    <span className="inline-block px-4 py-1 rounded-full bg-blonde-gold/20 text-blonde-gold text-xs font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
                      Handcrafted Elegance
                    </span>
                    <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 leading-tight serif">
                      Premium <br/>
                      <span className="text-blonde-gold italic">Skincare</span>
                    </h1>
                    <p className="text-xl text-white/70 font-light mb-12 max-w-lg leading-relaxed">
                      Discover the collection that redefines hydration. Designed for the modern woman who values luxury and results.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
                        className="px-10 py-5 bg-blonde-gold text-burgundy font-bold rounded-full shadow-2xl"
                      >
                        SHOP THE COLLECTION
                      </motion.button>
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-5 border-2 border-white/30 text-white font-bold rounded-full backdrop-blur-sm hover:bg-white hover:text-burgundy transition-all"
                      >
                        OUR PHILOSOPHY
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </section>

              {/* Product Grid */}
              <section id="shop" className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <motion.div
                      initial={{ opacity: 0, x: -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                    >
                      <h2 className="text-xs font-bold text-blonde-gold tracking-[0.4em] uppercase mb-4">The Essentials</h2>
                      <h3 className="text-5xl font-bold text-burgundy serif">Shop by Category</h3>
                    </motion.div>
                    
                    <motion.div 
                      className="flex p-1 bg-blonde-cream/20 rounded-2xl border border-blonde-gold/10"
                    >
                      {(['all', 'skincare', 'lipcare'] as const).map((cat) => (
                        <button
                          key={cat}
                          onClick={() => setActiveCategory(cat)}
                          className={`px-8 py-3 rounded-xl text-xs font-bold tracking-widest uppercase transition-all ${
                            activeCategory === cat 
                              ? 'bg-burgundy text-white shadow-lg' 
                              : 'text-gray-400 hover:text-burgundy'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </motion.div>
                  </div>

                  <motion.div 
                    layout
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12"
                  >
                    <AnimatePresence mode="popLayout">
                      {filteredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </section>
            </main>

            <footer className="bg-blonde-cream/20 border-t border-blonde-gold/10 pt-32 pb-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl font-bold text-burgundy mb-8 serif">VELVET & VINE</h2>
                <div className="flex justify-center space-x-8 text-sm font-bold text-gray-400 uppercase tracking-widest mb-12">
                  <a href="#" className="hover:text-burgundy transition-colors">Privacy</a>
                  <a href="#" className="hover:text-burgundy transition-colors">Terms</a>
                  <a href="#" className="hover:text-burgundy transition-colors">Shipping</a>
                  <a href="#" className="hover:text-burgundy transition-colors">Returns</a>
                </div>
                <p className="text-gray-400 text-xs">© {new Date().getFullYear()} Velvet & Vine Luxe. All rights reserved.</p>
              </div>
            </footer>

            <CartModal 
              isOpen={isCartOpen} 
              onClose={() => setIsCartOpen(false)}
              items={cart}
              onRemove={removeFromCart}
              onUpdateQuantity={updateQuantity}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
