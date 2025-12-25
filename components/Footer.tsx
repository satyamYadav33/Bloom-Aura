
import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest text-white pt-20 pb-10 mt-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-leafy via-rose to-leafy"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <Leaf size={32} className="text-leafy" />
              <span className="text-2xl font-serif font-bold">BloomAura</span>
            </Link>
            <p className="text-cream/60 leading-relaxed">
              Curating nature's finest to bring life and color into your urban spaces. Sustainability and premium quality in every leaf.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-leafy hover:border-leafy transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-leafy hover:border-leafy transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-leafy hover:border-leafy transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Shop</h4>
            <ul className="space-y-4 text-cream/60">
              <li><Link to="/shop" className="hover:text-leafy transition-colors">Indoor Plants</Link></li>
              <li><Link to="/shop" className="hover:text-leafy transition-colors">Outdoor Plants</Link></li>
              <li><Link to="/shop" className="hover:text-leafy transition-colors">Fresh Bouquets</Link></li>
              <li><Link to="/shop" className="hover:text-leafy transition-colors">Succulents</Link></li>
              <li><Link to="/shop" className="hover:text-leafy transition-colors">Botanical Gifts</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Information</h4>
            <ul className="space-y-4 text-cream/60">
              <li><Link to="/about" className="hover:text-leafy transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-leafy transition-colors">Contact Support</Link></li>
              <li><a href="#" className="hover:text-leafy transition-colors">Plant Care Tips</a></li>
              <li><a href="#" className="hover:text-leafy transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-leafy transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-6">Reach Us</h4>
            <ul className="space-y-6 text-cream/60">
              <li className="flex gap-4">
                <MapPin size={20} className="text-leafy shrink-0" />
                <span>123 Botanical Ave, Nature City, FL 33101</span>
              </li>
              <li className="flex gap-4">
                <Phone size={20} className="text-leafy shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex gap-4">
                <Mail size={20} className="text-leafy shrink-0" />
                <span>hello@bloomaura.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-cream/40">© 2024 BloomAura Store. All rights reserved.</p>
          <div className="flex gap-6">
            <img src="https://img.icons8.com/color/48/visa.png" className="h-6 opacity-60" alt="Visa" />
            <img src="https://img.icons8.com/color/48/mastercard.png" className="h-6 opacity-60" alt="Mastercard" />
            <img src="https://img.icons8.com/color/48/paypal.png" className="h-6 opacity-60" alt="Paypal" />
          </div>
        </div>
      </div>
    </footer>
  );
};
