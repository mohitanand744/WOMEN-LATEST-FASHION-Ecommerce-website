import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

const CATEGORIES = [
  { id: 1, name: 'Haute Couture', image: '/product0.webp' },
  { id: 2, name: 'Kimono Wraps', image: '/product1.webp' },
  { id: 3, name: 'Grecian Drapes', image: '/product2.webp' },
  { id: 4, name: 'Riviera Maxis', image: '/product3.webp' },
  { id: 5, name: 'Italian Lace', image: '/product4.webp' },
  { id: 6, name: 'Spanish Midis', image: '/product5.webp' },
  { id: 7, name: 'Sahara Sun', image: '/product9.webp' },
];

const CategorySlider = () => {
  const [halfWidth, setHalfWidth] = useState(0);
  const containerRef = useRef();

  useEffect(() => {
    if (containerRef.current) {
      // Calculate width of half the items (the original list)
      setHalfWidth(containerRef.current.scrollWidth / 2);
    }
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false }}
      className="container mx-auto px-6 py-20 relative overflow-hidden"
    >
      {/* Floating Gold Glassmorphic Bubbles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, -60, 0],
            x: [0, 30, 0],
            scale: [1, 1.1, 1],
            rotate: [0, 45, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 w-40 h-40 rounded-full bg-gradient-to-br from-gold-500/30 to-transparent backdrop-blur-md border border-gold-500/40"
        />
        <motion.div 
          animate={{ 
            y: [0, -100, 0],
            x: [0, -40, 0],
            scale: [1, 0.9, 1],
            rotate: [0, -45, 0]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/2 right-10 w-24 h-24 rounded-full bg-gradient-to-br from-gold-500/20 to-transparent backdrop-blur-md border border-gold-500/30"
        />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-[1px] w-12 bg-gold-500"></div>
            <span className="text-gold-400 text-sm font-bold uppercase tracking-[0.4em] font-body">Browse By</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Shop Categories</h2>
          <div className="w-24 h-1 bg-gold-500 rounded-full"></div>
        </div>

        <div className="overflow-hidden">
          <motion.div 
            ref={containerRef}
            animate={{ x: [0, -halfWidth] }}
            transition={{ 
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25, // Adjust this value to change speed (higher = slower)
                ease: "linear"
              }
            }}
            className="flex gap-8"
          >
            {/* Double the list to make seamless loop */}
            {[...CATEGORIES, ...CATEGORIES].map((cat, idx) => (
              <div
                key={`${cat.id}-${idx}`}
                className="flex-shrink-0 w-[280px] group"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4 border border-white/5 group-hover:border-white/10 transition-colors shadow-xl">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    draggable="false"
                    loading="lazy"
                    width="280"
                    height="373"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="absolute inset-0 flex items-end justify-center p-6">
                    <h3 className="text-xl font-serif text-white group-hover:text-gold-400 transition-colors">{cat.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default CategorySlider;
