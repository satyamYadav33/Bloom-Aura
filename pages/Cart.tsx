
import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';

export const Cart: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-40 pb-20 container mx-auto px-6 text-center">
        <div className="w-24 h-24 bg-leafy/5 rounded-full flex items-center justify-center mx-auto mb-8 text-leafy">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-4xl font-serif text-forest mb-6">Your cart is feeling a bit empty.</h2>
        <p className="text-forest/60 max-w-md mx-auto mb-10 text-lg">
          Looks like you haven't added any botanical beauties to your cart yet.
        </p>
        <Link to="/shop">
          <Button size="lg">Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <h1 className="text-4xl md:text-5xl font-serif text-forest mb-12">Your Green Basket</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
        {/* Cart List */}
        <div className="lg:col-span-2 space-y-8">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex flex-col sm:flex-row gap-6 bg-white p-6 rounded-3xl shadow-sm border border-leafy/5 group"
              >
                <Link to={`/product/${item.id}`} className="shrink-0 aspect-[4/5] sm:w-32 rounded-2xl overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </Link>
                
                <div className="flex-grow space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-serif text-forest mb-1">{item.name}</h3>
                      <p className="text-sm text-leafy font-medium uppercase tracking-wide">{item.category}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-forest/20 hover:text-rose transition-colors p-2"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center gap-3 bg-cream p-1.5 rounded-full border border-leafy/10">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-forest hover:bg-leafy hover:text-white transition-all shadow-sm"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-forest hover:bg-leafy hover:text-white transition-all shadow-sm"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <p className="text-xl font-bold text-forest">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <aside className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-leafy/10 sticky top-32">
          <h2 className="text-2xl font-serif text-forest mb-8">Order Summary</h2>
          
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-forest/60">
              <span>Subtotal</span>
              <span className="font-semibold text-forest">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-forest/60">
              <span>Shipping</span>
              <span className="font-semibold text-leafy">Free</span>
            </div>
            <div className="flex justify-between text-forest/60">
              <span>Taxes (calculated at checkout)</span>
              <span className="font-semibold text-forest">$0.00</span>
            </div>
          </div>

          <div className="h-px bg-leafy/10 mb-8"></div>

          <div className="flex justify-between text-2xl font-serif text-forest mb-10">
            <span>Total</span>
            <span className="text-leafy">${totalPrice.toFixed(2)}</span>
          </div>

          <Link to="/checkout">
            <Button size="lg" fullWidth className="gap-2 group">
              Proceed to Checkout 
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          
          <div className="mt-8 flex items-center gap-3 text-xs text-forest/40 justify-center">
            <Leaf size={14} className="text-leafy" />
            <span>Sustainability Fee: We plant 1 tree for every order.</span>
          </div>
        </aside>
      </div>
    </div>
  );
};
