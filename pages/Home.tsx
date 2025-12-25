
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, Truck, Recycle } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';

export const Home: React.FC = () => {
  const bestsellers = PRODUCTS.filter(p => p.isBestseller).slice(0, 4);

  return (
    <div className="space-y-32">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl font-serif text-forest leading-tight mb-6">
              Bring the <br />
              <span className="text-leafy">Greenery</span> Home
            </h1>
            <p className="text-lg text-forest/70 max-w-lg mb-10 leading-relaxed">
              Discover a curated collection of premium indoor and outdoor plants, fresh bouquets, and garden essentials to elevate your space and soul.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/shop">
                <Button size="lg">Explore Collection</Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg">Our Story</Button>
              </Link>
            </div>
            
            <div className="mt-16 flex items-center gap-10">
              <div>
                <span className="block text-3xl font-serif font-bold text-forest">500+</span>
                <span className="text-sm text-forest/60">Plant Varieties</span>
              </div>
              <div className="w-px h-10 bg-forest/10"></div>
              <div>
                <span className="block text-3xl font-serif font-bold text-forest">15k+</span>
                <span className="text-sm text-forest/60">Happy Clients</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1463936575829-25148e1db1b8?q=80&w=1200&auto=format&fit=crop" 
                alt="Main Hero"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-leafy/5">
              <div className="bg-leafy/10 p-3 rounded-full">
                <Leaf className="text-leafy" />
              </div>
              <div>
                <p className="text-sm font-semibold text-forest">Fresh Delivery</p>
                <p className="text-xs text-forest/60">Directly from our nursery</p>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Subtle decorative circle */}
        <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-leafy/5 rounded-full blur-3xl z-0"></div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-forest mb-4">Shop by Category</h2>
          <p className="text-forest/60 max-w-md mx-auto">Find the perfect botanical addition to your space</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat}
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Link to={`/shop?category=${cat}`} className="group block text-center bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-leafy/5">
                <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-leafy group-hover:text-white transition-colors text-leafy">
                  <Leaf size={32} />
                </div>
                <h3 className="font-serif text-lg text-forest">{cat}</h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-leafy/5 py-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl font-serif text-forest mb-4">Seasonal Bestsellers</h2>
              <p className="text-forest/60">Our most-loved green companions this month. These plants are easy to care for and stunning to look at.</p>
            </div>
            <Link to="/shop">
              <Button variant="ghost" className="group">
                View All <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-white hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-leafy/10 rounded-full flex items-center justify-center text-leafy mb-6">
              <Truck size={32} />
            </div>
            <h3 className="text-xl font-serif text-forest mb-4">Fast & Safe Delivery</h3>
            <p className="text-forest/60">We use specialized packaging to ensure your plants arrive healthy and stress-free.</p>
          </div>
          <div className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-white hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-rose/10 rounded-full flex items-center justify-center text-rose mb-6">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-xl font-serif text-forest mb-4">Quality Guaranteed</h3>
            <p className="text-forest/60">Every plant is inspected by our experts before shipping. 30-day health guarantee.</p>
          </div>
          <div className="flex flex-col items-center text-center p-8 rounded-3xl hover:bg-white hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-forest/10 rounded-full flex items-center justify-center text-forest mb-6">
              <Recycle size={32} />
            </div>
            <h3 className="text-xl font-serif text-forest mb-4">Sustainable Care</h3>
            <p className="text-forest/60">We use biodegradable materials and source only from responsible, ethical nurseries.</p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container mx-auto px-6">
        <div className="bg-forest rounded-[3rem] p-12 md:p-20 relative overflow-hidden text-center text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-leafy/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Join Our Green Community</h2>
            <p className="text-cream/70 mb-10 text-lg">
              Sign up for our newsletter to receive plant care tips, exclusive discounts, and first access to new arrivals.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-grow px-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-leafy placeholder:text-white/40"
              />
              <Button variant="primary" size="lg">Subscribe</Button>
            </form>
            <p className="mt-6 text-sm text-cream/30">Respecting your inbox. Unsubscribe at any time.</p>
          </div>
        </div>
      </section>
    </div>
  );
};
