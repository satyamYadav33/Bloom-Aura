
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { Button } from '../components/Button';

export const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <div className="text-center mb-20 max-w-2xl mx-auto">
        <h1 className="text-5xl font-serif text-forest mb-6">Let's Keep in Touch</h1>
        <p className="text-forest/60 text-lg leading-relaxed">
          Whether you need plant care advice, have questions about your order, or just want to talk about leaves, we're here for you.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-12"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-leafy/10 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-leafy/10 rounded-2xl flex items-center justify-center text-leafy mb-6 group-hover:bg-leafy group-hover:text-white transition-colors">
                <Mail size={24} />
              </div>
              <h3 className="text-lg font-serif text-forest mb-2">Email Us</h3>
              <p className="text-forest/60">hello@bloomaura.com</p>
              <p className="text-forest/60 text-sm mt-1">Response within 24h</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-leafy/10 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-12 h-12 bg-leafy/10 rounded-2xl flex items-center justify-center text-leafy mb-6 group-hover:bg-leafy group-hover:text-white transition-colors">
                <Phone size={24} />
              </div>
              <h3 className="text-lg font-serif text-forest mb-2">Call Us</h3>
              <p className="text-forest/60">+1 (555) 123-4567</p>
              <p className="text-forest/60 text-sm mt-1">Mon-Fri: 9am-6pm</p>
            </div>
          </div>

          <div className="bg-forest p-10 rounded-[3rem] text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-leafy/10 rounded-full blur-3xl"></div>
            <div className="flex gap-6 mb-8">
              <MapPin size={32} className="text-leafy shrink-0" />
              <div>
                <h3 className="text-xl font-serif mb-2">Main Nursery & Studio</h3>
                <p className="text-cream/60 leading-relaxed">
                  123 Botanical Avenue <br />
                  Nature City, FL 33101 <br />
                  United States
                </p>
              </div>
            </div>
            <div className="h-64 rounded-2xl overflow-hidden bg-white/10 flex items-center justify-center">
              <span className="text-cream/30 italic font-serif">Interactive map loading...</span>
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white p-10 md:p-14 rounded-[3.5rem] shadow-2xl border border-leafy/5"
        >
          <div className="flex items-center gap-4 mb-10">
            <MessageCircle className="text-leafy" size={28} />
            <h2 className="text-3xl font-serif text-forest">Send a Message</h2>
          </div>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-forest/40">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full px-6 py-4 rounded-2xl bg-cream border-2 border-transparent focus:border-leafy focus:bg-white outline-none transition-all placeholder:text-forest/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-forest/40">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full px-6 py-4 rounded-2xl bg-cream border-2 border-transparent focus:border-leafy focus:bg-white outline-none transition-all placeholder:text-forest/20"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-forest/40">Subject</label>
              <select className="w-full px-6 py-4 rounded-2xl bg-cream border-2 border-transparent focus:border-leafy focus:bg-white outline-none transition-all">
                <option>General Inquiry</option>
                <option>Order Support</option>
                <option>Plant Care Advice</option>
                <option>Partnership</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-forest/40">Your Message</label>
              <textarea 
                rows={5}
                placeholder="How can we help you?"
                className="w-full px-6 py-4 rounded-2xl bg-cream border-2 border-transparent focus:border-leafy focus:bg-white outline-none transition-all resize-none placeholder:text-forest/20"
              ></textarea>
            </div>
            <Button size="lg" fullWidth className="gap-2 group">
              Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};
