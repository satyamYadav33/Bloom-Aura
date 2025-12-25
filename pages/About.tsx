
import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Heart, Users, Globe } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      {/* Story */}
      <section className="container mx-auto px-6 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="text-5xl md:text-6xl font-serif text-forest mb-8">Nurturing Spaces, <br />One Leaf at a Time.</h1>
            <div className="space-y-6 text-lg text-forest/70 leading-relaxed">
              <p>
                Founded in 2021, BloomAura started with a simple realization: the modern urban life is often disconnected from nature's soothing presence. We set out to change that by making high-quality, sustainably sourced plants accessible to everyone.
              </p>
              <p>
                Our team of passionate botanists and designers travels across the country to source the healthiest plants directly from local growers. Every specimen in our greenhouse is nurtured with care before finding its forever home with you.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-700">
              <img src="https://images.unsplash.com/photo-1557428869-b199fccf54b8?q=80&w=1200&auto=format&fit=crop" alt="Founder Story" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-forest py-32 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif mb-4">Our Rooted Values</h2>
            <p className="text-cream/50 max-w-md mx-auto">What drives us every single day</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: Leaf, title: "Nature First", desc: "We prioritize biological diversity and healthy ecosystems in everything we do." },
              { icon: Heart, title: "Care Centric", desc: "Our plants aren't just products; they're living beings that deserve the best care." },
              { icon: Globe, title: "Ethical Sourcing", desc: "We work only with nurseries that respect workers and the environment." },
              { icon: Users, title: "Community", desc: "Helping thousands of people find joy and tranquility in their own botanical sanctuaries." }
            ].map((value, idx) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-leafy">
                  <value.icon size={32} />
                </div>
                <h3 className="text-xl font-serif mb-4">{value.title}</h3>
                <p className="text-cream/50 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="container mx-auto px-6 mt-32">
        <div className="bg-cream p-12 md:p-20 rounded-[4rem] border-2 border-leafy/10 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <h2 className="text-4xl font-serif text-forest mb-8">Committed to a <br />Greener Tomorrow</h2>
            <p className="text-forest/70 text-lg leading-relaxed mb-8">
              At BloomAura, sustainability isn't a buzzword—it's the soil our business grows in. 
              We use 100% recyclable shipping materials and for every plant sold, we contribute to reforestation projects in the Amazon and Sub-Saharan Africa.
            </p>
            <div className="flex gap-12">
              <div>
                <p className="text-4xl font-serif text-leafy font-bold mb-1">25k+</p>
                <p className="text-sm text-forest/50 uppercase font-bold tracking-widest">Trees Planted</p>
              </div>
              <div>
                <p className="text-4xl font-serif text-leafy font-bold mb-1">0%</p>
                <p className="text-sm text-forest/50 uppercase font-bold tracking-widest">Single-use Plastic</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 grid grid-cols-2 gap-6">
            <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=400&auto=format&fit=crop" className="rounded-3xl shadow-lg mt-12" alt="Eco 1" />
            <img src="https://images.unsplash.com/photo-1530836361253-efad5cb2fe2c?q=80&w=400&auto=format&fit=crop" className="rounded-3xl shadow-lg -mt-12" alt="Eco 2" />
          </div>
        </div>
      </section>
    </div>
  );
};
