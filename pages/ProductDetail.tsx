
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Droplets, Sun, Wind, Heart, ShoppingCart, ArrowLeft, Check } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';

export const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState('description');
  const [added, setAdded] = useState(false);

  const product = PRODUCTS.find(p => p.id === id);
  const related = PRODUCTS.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);

  if (!product) {
    return (
      <div className="pt-40 text-center">
        <h2 className="text-3xl font-serif">Product Not Found</h2>
        <Link to="/shop" className="text-leafy underline mt-4 inline-block">Back to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <Link to="/shop" className="inline-flex items-center gap-2 text-forest/60 hover:text-leafy transition-colors mb-10 group">
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
        Back to Gallery
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="flex items-center gap-2 text-leafy font-semibold uppercase tracking-widest text-sm mb-4">
            <span>{product.category}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-leafy"></span>
            {product.isBestseller && <span>Bestseller</span>}
          </div>
          
          <h1 className="text-5xl font-serif text-forest mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center text-amber-500">
              <Star size={18} fill="currentColor" />
              <span className="ml-1.5 font-bold text-forest">{product.rating}</span>
            </div>
            <span className="text-forest/30">|</span>
            <span className="text-sm text-forest/60 underline cursor-pointer">42 Customer Reviews</span>
          </div>

          <p className="text-3xl font-bold text-forest mb-10">${product.price.toFixed(2)}</p>

          <div className="flex gap-4 mb-12">
            <Button 
              size="lg" 
              className="flex-grow gap-2"
              onClick={handleAddToCart}
            >
              {added ? <Check size={20} /> : <ShoppingCart size={20} />}
              {added ? 'Added to Cart' : 'Add to Cart'}
            </Button>
            <button className="w-14 h-14 rounded-full border-2 border-leafy/20 flex items-center justify-center text-rose hover:bg-rose/5 transition-colors">
              <Heart size={24} />
            </button>
          </div>

          {/* Care Details Cards */}
          <div className="grid grid-cols-3 gap-4 mb-12">
            <div className="bg-white p-4 rounded-2xl border border-leafy/5 text-center">
              <Droplets className="mx-auto mb-2 text-leafy" size={24} />
              <p className="text-xs text-forest/40 uppercase font-bold tracking-tight mb-1">Water</p>
              <p className="text-sm font-semibold text-forest">{product.care.water}</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-leafy/5 text-center">
              <Sun className="mx-auto mb-2 text-leafy" size={24} />
              <p className="text-xs text-forest/40 uppercase font-bold tracking-tight mb-1">Light</p>
              <p className="text-sm font-semibold text-forest">{product.care.light}</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-leafy/5 text-center">
              <Wind className="mx-auto mb-2 text-leafy" size={24} />
              <p className="text-xs text-forest/40 uppercase font-bold tracking-tight mb-1">Humidity</p>
              <p className="text-sm font-semibold text-forest">{product.care.humidity}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="border-b border-leafy/10 flex gap-8 mb-6">
            <button 
              onClick={() => setActiveTab('description')}
              className={`pb-4 text-sm font-bold uppercase tracking-wider relative transition-colors ${activeTab === 'description' ? 'text-forest' : 'text-forest/40'}`}
            >
              Description
              {activeTab === 'description' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 w-full h-0.5 bg-leafy" />}
            </button>
            <button 
              onClick={() => setActiveTab('care')}
              className={`pb-4 text-sm font-bold uppercase tracking-wider relative transition-colors ${activeTab === 'care' ? 'text-forest' : 'text-forest/40'}`}
            >
              Plant Care
              {activeTab === 'care' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 w-full h-0.5 bg-leafy" />}
            </button>
          </div>
          
          <div className="text-forest/70 leading-relaxed">
            {activeTab === 'description' ? (
              <p>{product.description}</p>
            ) : (
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-leafy/10 flex items-center justify-center shrink-0">
                    <Check size={14} className="text-leafy" />
                  </div>
                  <span>Avoid overwatering. Let the top inch of soil dry out between waterings.</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-leafy/10 flex items-center justify-center shrink-0">
                    <Check size={14} className="text-leafy" />
                  </div>
                  <span>Wipe the leaves with a damp cloth periodically to keep them shiny and dust-free.</span>
                </li>
                <li className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-leafy/10 flex items-center justify-center shrink-0">
                    <Check size={14} className="text-leafy" />
                  </div>
                  <span>Rotate your plant every few months for even growth on all sides.</span>
                </li>
              </ul>
            )}
          </div>
        </motion.div>
      </div>

      {/* Related */}
      <section>
        <h2 className="text-3xl font-serif text-forest mb-12">You Might Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {related.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
