
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { Button } from './Button';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </Link>
        <button className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full text-rose opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-white">
          <Heart size={18} />
        </button>
        {product.isBestseller && (
          <span className="absolute top-4 left-4 bg-leafy text-white text-[10px] uppercase font-bold px-2 py-1 rounded">
            Bestseller
          </span>
        )}
      </div>

      <div className="p-5 flex-grow flex flex-col">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-leafy font-medium tracking-wide uppercase">{product.category}</span>
          <div className="flex items-center text-amber-500 text-xs">
            <Star size={12} fill="currentColor" />
            <span className="ml-1 text-forest/60 font-semibold">{product.rating}</span>
          </div>
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-serif text-forest group-hover:text-leafy transition-colors mb-2">{product.name}</h3>
        </Link>
        <p className="text-sm text-forest/60 line-clamp-2 mb-4">{product.description}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-forest">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => addToCart(product)}
            className="bg-cream hover:bg-leafy hover:text-white text-leafy p-2.5 rounded-full transition-all duration-300"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
