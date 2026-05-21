import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import ProductCard from './ProductCard';

const TRENDING_PRODUCTS = [
  {
    id: 105,
    name: "Sahara Sun Maxi Dress",
    price: 395.00,
    image: "/product9.webp",
    category: "Dresses"
  },
  {
    id: 101,
    name: 'Velvet Evening Blazer',
    category: 'Outerwear',
    price: 899.00,
    image: '/product4.webp'
  },
  {
    id: 102,
    name: 'Silk Satin Gown',
    category: 'Evening Wear',
    price: 1299.00,
    image: '/product5.webp'
  },
  {
    id: 103,
    name: 'Diamond Encrusted Clutch',
    category: 'Accessories',
    price: 2499.00,
    image: '/product6.webp'
  },
  {
    id: 104,
    name: 'Gold Trimmed Stilettos',
    category: 'Shoes',
    price: 799.00,
    image: '/product1.webp'
  }
];

const TrendingSlider = ({ onAddToCart, onAddToWishlist, wishlistItems }) => {
  const [halfWidth, setHalfWidth] = useState(0);
  const containerRef = useRef();

  useEffect(() => {
    if (containerRef.current) {
      setHalfWidth(containerRef.current.scrollWidth / 2);
    }
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false }}
      className="w-full relative overflow-hidden py-20"
    >
      {/* Background Effect - Full Width */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <img src="/bgEffect.avif" className="w-full h-full object-cover" alt="" />
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-6 mb-16">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-4 mb-2">
              <div className="h-[1px] w-12 bg-gold-500"></div>
              <span className="text-gold-400 text-sm font-bold uppercase tracking-[0.4em] font-body">Curated For You</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Trending Now</h2>
            <div className="w-24 h-1 bg-gold-500 rounded-full"></div>
          </div>
        </div>

        {/* Auto-sliding container */}
        <div className="overflow-hidden cursor-grab active:cursor-grabbing">
          <motion.div 
            ref={containerRef}
            animate={{ x: [0, -halfWidth] }}
            transition={{ 
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40, // Slower speed for product cards
                ease: "linear"
              }
            }}
            className="flex gap-8 px-6"
            style={{ width: 'max-content' }}
          >
            {/* Double the list to make seamless loop */}
            {[...TRENDING_PRODUCTS, ...TRENDING_PRODUCTS].map((product, idx) => (
              <div
                key={`${product.id}-${idx}`}
                className="flex-shrink-0 w-[320px]"
              >
                <ProductCard 
                  product={product} 
                  onAddToCart={onAddToCart} 
                  onAddToWishlist={onAddToWishlist}
                  isWishlisted={wishlistItems?.some(item => item.id === product.id)}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default TrendingSlider;
