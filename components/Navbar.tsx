
import React from 'react';
import { User, CartItem } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onOpenCart: () => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onOpenCart, cartCount }) => {
  return (
    <nav className="sticky top-0 z-40 bg-white border-b border-blonde-gold/20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-8">
            <h1 className="text-3xl font-bold text-burgundy tracking-tight">
              VELVET <span className="text-blonde-gold font-light">&</span> VINE
            </h1>
            <div className="hidden md:flex space-x-6 text-sm font-medium text-gray-700">
              <a href="#skincare" className="hover:text-burgundy transition-colors">Skincare</a>
              <a href="#lipcare" className="hover:text-burgundy transition-colors">Lipcare</a>
              <a href="#about" className="hover:text-burgundy transition-colors">Our Story</a>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            {user && (
              <div className="hidden sm:flex flex-col items-end mr-4">
                <span className="text-xs text-gray-500">Welcome,</span>
                <span className="text-sm font-semibold text-burgundy">{user.firstName}</span>
              </div>
            )}
            
            <button 
              onClick={onOpenCart}
              className="relative p-2 text-gray-700 hover:text-burgundy transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 11h14l1 12H4l1-12z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-burgundy text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button 
              onClick={onLogout}
              className="text-sm font-medium text-gray-600 hover:text-burgundy"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
