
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
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        className="absolute -top-64 -left-64 w-[600px] h-[600px] bg-burgundy/5 rounded-full blur-[100px]"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-64 -right-64 w-[600px] h-[600px] bg-blonde-gold/10 rounded-full blur-[100px]"
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-md border border-blonde-gold/20 z-10"
      >
        <div className="text-center mb-8">
          <motion.h1 
            initial={{ letterSpacing: "0.1em" }}
            animate={{ letterSpacing: "0.3em" }}
            className="text-3xl font-bold text-burgundy mb-2"
          >
            VELVET & VINE
          </motion.h1>
          <p className="text-gray-400 text-sm font-light uppercase tracking-widest">A Boutique Experience</p>
        </div>

        <div className="flex mb-8 bg-blonde-cream/30 p-1 rounded-xl">
          <button 
            className={`flex-1 py-3 text-xs font-bold rounded-lg transition-all ${mode === 'signup' ? 'bg-burgundy text-white shadow-md' : 'text-gray-500'}`}
            onClick={() => setMode('signup')}
          >
            SIGN UP
          </button>
          <button 
            className={`flex-1 py-3 text-xs font-bold rounded-lg transition-all ${mode === 'login' ? 'bg-burgundy text-white shadow-md' : 'text-gray-500'}`}
            onClick={() => setMode('login')}
          >
            LOG IN
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <AnimatePresence mode="wait">
            {mode === 'signup' && (
              <motion.div 
                key="names"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">First Name</label>
                  <input required name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-4 py-3 bg-blonde-cream/20 border border-blonde-gold/10 rounded-xl focus:border-burgundy/50 outline-none transition-all" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Last Name</label>
                  <input required name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full px-4 py-3 bg-blonde-cream/20 border border-blonde-gold/10 rounded-xl focus:border-burgundy/50 outline-none transition-all" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Email</label>
            <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 bg-blonde-cream/20 border border-blonde-gold/10 rounded-xl focus:border-burgundy/50 outline-none transition-all" />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase ml-1">Password</label>
            <input required type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full px-4 py-3 bg-blonde-cream/20 border border-blonde-gold/10 rounded-xl focus:border-burgundy/50 outline-none transition-all" />
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-4 bg-burgundy text-white font-bold rounded-xl shadow-lg hover:shadow-burgundy/20 transition-all"
          >
            {mode === 'signup' ? 'CREATE ACCOUNT' : 'LOG IN'}
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default AuthForm;
