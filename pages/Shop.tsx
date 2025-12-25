
import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, SlidersHorizontal, Search, X } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../constants';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/Button';

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState(150);

  const activeCategory = searchParams.get('category') || 'All';

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory;
      const matchPrice = p.price <= priceRange;
      return matchCat && matchPrice;
    }).sort((a, b) => {
      if (sortBy === 'low') return a.price - b.price;
      if (sortBy === 'high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
  }, [activeCategory, sortBy, priceRange]);

  const setCategory = (cat: string) => {
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-serif text-forest mb-4">Our Greenhouse</h1>
          <p className="text-forest/60">Showing {filteredProducts.length} unique botanicals</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border-2 transition-all ${showFilters ? 'bg-forest text-white border-forest' : 'border-leafy/20 text-forest hover:border-leafy'}`}
          >
            <Filter size={18} />
            <span>Filters</span>
          </button>
          
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent border-2 border-leafy/20 rounded-full px-5 py-2.5 text-forest outline-none focus:border-leafy"
          >
            <option value="newest">Newest Arrivals</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Mobile Filters Sidebar / Desktop Sidebar */}
        <AnimatePresence>
          {(showFilters || window.innerWidth > 1024) && (
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className={`lg:w-64 space-y-10 ${!showFilters && 'hidden lg:block'}`}
            >
              {/* Category Filter */}
              <div>
                <h3 className="font-serif text-xl text-forest mb-6">Categories</h3>
                <div className="space-y-3">
                  {['All', ...CATEGORIES].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat)}
                      className={`w-full text-left px-4 py-2 rounded-xl transition-all ${activeCategory === cat ? 'bg-leafy text-white' : 'text-forest/60 hover:bg-leafy/5 hover:text-leafy'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h3 className="font-serif text-xl text-forest mb-6">Price Range</h3>
                <input 
                  type="range" 
                  min="0" 
                  max="150" 
                  step="5"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-2 bg-leafy/10 rounded-lg appearance-none cursor-pointer accent-leafy"
                />
                <div className="flex justify-between mt-2 text-sm text-forest/60">
                  <span>$0</span>
                  <span className="font-bold text-leafy">Up to ${priceRange}</span>
                </div>
              </div>

              {/* Reset */}
              <Button 
                variant="outline" 
                fullWidth 
                onClick={() => {
                  setCategory('All');
                  setPriceRange(150);
                }}
              >
                Reset All Filters
              </Button>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="flex-grow">
          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              <motion.div 
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </motion.div>
            ) : (
              <motion.div 
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 bg-leafy/5 rounded-full flex items-center justify-center mx-auto mb-6 text-leafy">
                  <Search size={40} />
                </div>
                <h3 className="text-2xl font-serif text-forest mb-2">No plants found</h3>
                <p className="text-forest/60">Try adjusting your filters or search criteria.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
