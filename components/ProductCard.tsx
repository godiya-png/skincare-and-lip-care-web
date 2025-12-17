
import React from 'react';
import { Product } from '../types';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-blonde-gold/5 flex flex-col"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <motion.img 
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8 }}
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <motion.span 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-burgundy rounded-full shadow-sm"
          >
            {product.subCategory}
          </motion.span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-burgundy transition-colors">
            {product.name}
          </h3>
          <span className="text-lg font-medium text-burgundy">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-gray-500 text-sm font-light mb-6 flex-grow">
          {product.description}
        </p>
        
        <motion.button 
          whileHover={{ scale: 1.02, backgroundColor: "#800020", color: "#FFFFFF" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onAddToCart(product)}
          className="w-full py-3 bg-blonde-cream/50 text-burgundy font-bold border border-burgundy/20 rounded-xl transition-all duration-300"
        >
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
