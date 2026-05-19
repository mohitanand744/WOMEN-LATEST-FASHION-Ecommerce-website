import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import ProductCard from './ProductCard';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const AutoMarquee = ({ products, onAddToCart, onAddToWishlist, wishlistItems, speed = 30, reverse = false }) => {
  const containerRef = useRef();
  const [contentWidth, setContentWidth] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setContentWidth(containerRef.current.scrollWidth / 2);
    }
  }, [products]);

  return (
    <div className="overflow-hidden py-4">
      <motion.div
        ref={containerRef}
        animate={{ x: reverse ? [-contentWidth, 0] : [0, -contentWidth] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
        className="flex gap-4"
        style={{ width: "max-content" }}
      >
        {[...products, ...products].map((product, idx) => (
          <div key={`${product.id}-${idx}`} className="w-[280px] flex-shrink-0">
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
  );
};

const ProductGrid = ({ products, onAddToCart, onAddToWishlist, wishlistItems }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile && products.length > 2) {
    // Divide products into two parts for the dual marquee
    const part1 = products.slice(0, Math.ceil(products.length / 2));
    const part2 = products.slice(Math.ceil(products.length / 2));

    return (
      <div className="flex flex-col gap-8 -mx-6">
        <AutoMarquee 
          products={part1} 
          onAddToCart={onAddToCart} 
          onAddToWishlist={onAddToWishlist} 
          wishlistItems={wishlistItems}
          speed={25} 
        />
        {part2.length > 0 && (
          <AutoMarquee 
            products={part2} 
            onAddToCart={onAddToCart} 
            onAddToWishlist={onAddToWishlist} 
            wishlistItems={wishlistItems}
            speed={30} 
            reverse={true} 
          />
        )}
        
        <div className="px-6 mt-4">
          <p className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-black text-center">
            Swipe or explore the collection
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      key={products.map(p => p.id).join(',')}
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16"
    >
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onAddToCart={onAddToCart} 
          onAddToWishlist={onAddToWishlist} 
          isWishlisted={wishlistItems?.some(item => item.id === product.id)}
        />
      ))}
    </motion.div>
  );
};

export default ProductGrid;
