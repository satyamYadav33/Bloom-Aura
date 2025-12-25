
import React from 'react';
import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';

export const LeafBackground: React.FC = () => {
  const leaves = Array.from({ length: 12 });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
      {leaves.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            opacity: 0, 
            x: Math.random() * window.innerWidth, 
            y: -100,
            rotate: 0 
          }}
          animate={{ 
            opacity: [0, 0.15, 0.15, 0], 
            y: window.innerHeight + 100,
            x: (Math.random() - 0.5) * 400 + (Math.random() * window.innerWidth),
            rotate: 360 
          }}
          transition={{ 
            duration: 15 + Math.random() * 20, 
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear"
          }}
          className="absolute text-leafy"
        >
          <Leaf size={24 + Math.random() * 24} />
        </motion.div>
      ))}
    </div>
  );
};
