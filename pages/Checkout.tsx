
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, CreditCard, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export const Checkout: React.FC = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<'details' | 'success'>('details');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
    clearCart();
  };

  if (step === 'success') {
    return (
      <div className="pt-40 pb-20 container mx-auto px-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-xl mx-auto"
        >
          <div className="w-24 h-24 bg-leafy/10 rounded-full flex items-center justify-center mx-auto mb-8 text-leafy">
            <CheckCircle2 size={64} />
          </div>
          <h1 className="text-5xl font-serif text-forest mb-6">Order Placed!</h1>
          <p className="text-forest/60 text-lg mb-10 leading-relaxed">
            Thank you for choosing BloomAura. We've received your order and are currently preparing your new green friends for their journey home. Check your email for a confirmation and tracking details soon!
          </p>
          <div className="bg-cream p-8 rounded-3xl border border-leafy/10 mb-10 flex items-center justify-between">
            <div className="text-left">
              <p className="text-xs uppercase font-bold text-forest/40 mb-1 tracking-widest">Order Number</p>
              <p className="text-xl font-serif text-forest">#BA-948572</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase font-bold text-forest/40 mb-1 tracking-widest">Expected Delivery</p>
              <p className="text-xl font-serif text-forest">Oct 24 - 26</p>
            </div>
          </div>
          <Link to="/">
            <Button size="lg" className="gap-2">Back to Homepage <ArrowRight size={18} /></Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-4xl font-serif text-forest mb-12">Checkout Details</h1>
          
          <form onSubmit={handleSubmit} className="space-y-10">
            {/* Contact */}
            <section>
              <h2 className="text-xl font-serif text-forest mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-leafy/10 flex items-center justify-center text-leafy text-sm font-bold">1</div>
                Contact Information
              </h2>
              <div className="space-y-4">
                <input type="email" placeholder="Email Address" required className="w-full px-6 py-4 rounded-2xl bg-white border border-leafy/10 focus:border-leafy outline-none transition-all" />
                <div className="flex items-center gap-2 px-2">
                  <input type="checkbox" id="news" className="accent-leafy" />
                  <label htmlFor="news" className="text-sm text-forest/60">Keep me updated on news and exclusive offers</label>
                </div>
              </div>
            </section>

            {/* Shipping */}
            <section>
              <h2 className="text-xl font-serif text-forest mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-leafy/10 flex items-center justify-center text-leafy text-sm font-bold">2</div>
                Shipping Address
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" required className="px-6 py-4 rounded-2xl bg-white border border-leafy/10 focus:border-leafy outline-none transition-all" />
                  <input type="text" placeholder="Last Name" required className="px-6 py-4 rounded-2xl bg-white border border-leafy/10 focus:border-leafy outline-none transition-all" />
                </div>
                <input type="text" placeholder="Address" required className="w-full px-6 py-4 rounded-2xl bg-white border border-leafy/10 focus:border-leafy outline-none transition-all" />
                <div className="grid grid-cols-3 gap-4">
                  <input type="text" placeholder="City" required className="px-6 py-4 rounded-2xl bg-white border border-leafy/10 focus:border-leafy outline-none transition-all" />
                  <input type="text" placeholder="State" required className="px-6 py-4 rounded-2xl bg-white border border-leafy/10 focus:border-leafy outline-none transition-all" />
                  <input type="text" placeholder="ZIP" required className="px-6 py-4 rounded-2xl bg-white border border-leafy/10 focus:border-leafy outline-none transition-all" />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section>
              <h2 className="text-xl font-serif text-forest mb-6 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-leafy/10 flex items-center justify-center text-leafy text-sm font-bold">3</div>
                Payment Method
              </h2>
              <div className="bg-white p-8 rounded-3xl border border-leafy/10 space-y-6">
                <div className="flex items-center justify-between p-4 rounded-xl border-2 border-leafy bg-leafy/5">
                  <div className="flex items-center gap-3">
                    <CreditCard className="text-leafy" />
                    <span className="font-semibold">Credit Card</span>
                  </div>
                  <div className="flex gap-2">
                    <img src="https://img.icons8.com/color/48/visa.png" className="h-6" alt="Visa" />
                    <img src="https://img.icons8.com/color/48/mastercard.png" className="h-6" alt="Mastercard" />
                  </div>
                </div>
                <div className="space-y-4">
                  <input type="text" placeholder="Card Number" required className="w-full px-6 py-3 rounded-xl border border-leafy/10 focus:border-leafy outline-none" />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MM / YY" required className="px-6 py-3 rounded-xl border border-leafy/10 focus:border-leafy outline-none" />
                    <input type="text" placeholder="CVC" required className="px-6 py-3 rounded-xl border border-leafy/10 focus:border-leafy outline-none" />
                  </div>
                </div>
              </div>
            </section>

            <Button size="lg" fullWidth type="submit" className="gap-2">Complete Purchase <ShieldCheck size={20} /></Button>
          </form>
        </motion.div>

        {/* Order Summary Sidebar */}
        <aside className="lg:sticky lg:top-32 space-y-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-leafy/10">
            <h2 className="text-2xl font-serif text-forest mb-8">Summary</h2>
            <div className="max-h-80 overflow-y-auto custom-scrollbar pr-2 mb-8 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-serif text-forest text-sm">{item.name}</h4>
                    <p className="text-xs text-forest/50">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-forest">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div >
            
            <div className="h-px bg-leafy/10 mb-6"></div>
            
            <div className="space-y-4 text-sm text-forest/60">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-forest font-semibold">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-leafy font-semibold">Free</span>
              </div>
              <div className="flex justify-between text-xl font-serif text-forest pt-4">
                <span>Total</span>
                <span className="text-leafy">${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
          
          <div className="p-8 rounded-3xl bg-cream border-2 border-dashed border-leafy/20 flex items-start gap-4">
            <ShoppingBag className="text-leafy shrink-0" />
            <div>
              <p className="text-sm font-bold text-forest uppercase tracking-widest mb-1">Eco-Shipping</p>
              <p className="text-xs text-forest/60">Your order will be shipped in our signature zero-waste breathable packaging to ensure plant health.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
