
import React, { useState } from 'react';
import { AuthMode, User } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface AuthFormProps {
  onAuth: (user: User) => void;
}

const AuthForm: React.FC<AuthFormProps> = ({ onAuth }) => {
  const [mode, setMode] = useState<AuthMode>('signup');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user: User = {
      firstName: formData.firstName || 'Guest',
      lastName: formData.lastName || '',
      email: formData.email,
      isAuthenticated: true
    };
    onAuth(user);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF9F6] p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.1, scale: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
        className="absolute -top-24 -left-24 w-96 h-96 bg-burgundy rounded-full blur-3xl"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.1, scale: 1.1 }}
        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", delay: 1 }}
        className="absolute -bottom-24 -right-24 w-96 h-96 bg-blonde-gold rounded-full blur-3xl"
      />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-white p-8 md:p-12 rounded-2xl shadow-2xl w-full max-w-md border border-blonde-gold/10 z-10"
      >
        <div className="text-center mb-10">
          <motion.h1 
            initial={{ letterSpacing: "0.1em" }}
            animate={{ letterSpacing: "0.2em" }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
            className="text-4xl font-bold text-burgundy mb-2"
          >
            VELVET & VINE
          </motion.h1>
          <p className="text-gray-500 font-light">Elegance in every drop.</p>
        </div>

        <div className="flex mb-8 border-b border-gray-100 relative">
          <button 
            className={`flex-1 pb-4 text-sm font-semibold transition-all ${mode === 'signup' ? 'text-burgundy' : 'text-gray-400'}`}
            onClick={() => setMode('signup')}
          >
            Create Account
          </button>
          <button 
            className={`flex-1 pb-4 text-sm font-semibold transition-all ${mode === 'login' ? 'text-burgundy' : 'text-gray-400'}`}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <motion.div 
            animate={{ x: mode === 'signup' ? 0 : '100%' }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-burgundy"
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <AnimatePresence mode="wait">
            {mode === 'signup' && (
              <motion.div 
                key="signup-fields"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="grid grid-cols-2 gap-4 overflow-hidden"
              >
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">First Name</label>
                  <input 
                    required
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-blonde-cream/30 border border-blonde-gold/20 rounded-lg focus:ring-2 focus:ring-burgundy outline-none transition-all"
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Last Name</label>
                  <input 
                    required
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-blonde-cream/30 border border-blonde-gold/20 rounded-lg focus:ring-2 focus:ring-burgundy outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address</label>
            <input 
              required
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-blonde-cream/30 border border-blonde-gold/20 rounded-lg focus:ring-2 focus:ring-burgundy outline-none transition-all"
              placeholder="jane@example.com"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Password</label>
            <input 
              required
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              className="w-full px-4 py-3 bg-blonde-cream/30 border border-blonde-gold/20 rounded-lg focus:ring-2 focus:ring-burgundy outline-none transition-all"
              placeholder="••••••••"
            />
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 bg-burgundy text-white font-bold rounded-lg hover:bg-burgundy-dark transition-all shadow-lg hover:shadow-xl"
          >
            {mode === 'signup' ? 'Begin Your Journey' : 'Welcome Back'}
          </motion.button>
        </form>

        <p className="mt-8 text-center text-xs text-gray-400">
          By continuing, you agree to Velvet & Vine's <br/>
          <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>.
        </p>
      </motion.div>
    </div>
  );
};

export default AuthForm;
