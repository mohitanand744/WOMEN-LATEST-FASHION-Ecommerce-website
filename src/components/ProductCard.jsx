import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Heart, Star } from 'lucide-react';

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const ProductCard = ({ product, onAddToCart, onAddToWishlist, isWishlisted }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      variants={itemVariants}
      className="group relative border-2 border-gold-500 rounded-[2rem] p-4 bg-gold-500/10 flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-dark-800 rounded-2xl mb-6 border border-white/5 transition-all duration-500 group-hover:border-gold-500/30 group-hover:shadow-[0_10px_30px_rgba(212,175,55,0.1)]">
        {/* Product Image */}
        <motion.img
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          draggable="false"
          loading="lazy"
          width="400"
          height="600"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 z-20">
          <span className="bg-black/60 backdrop-blur-md text-gold-400 text-[0.7rem] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-gold-500/20">
            New Arrival
          </span>
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => onAddToWishlist && onAddToWishlist(product)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white hover:text-gold-400 transition-colors"
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart size={16} className={isWishlisted ? 'fill-gold-400 text-gold-400' : ''} aria-hidden="true" />
        </button>
      </div>

      {/* Content Container */}
      <div className="flex flex-col items-center text-center px-2 w-full flex-grow justify-between mt-4">
        <div>
          {/* Category */}
          <span className="text-gold-500 text-[0.65rem] uppercase tracking-[0.5em] mb-2 font-body font-bold block">
            {product.category}
          </span>

          {/* Title */}
          <div className="h-[3.5rem] flex items-center justify-center mb-2">
            <h3 className="text-2xl font-serif text-white group-hover:text-gold-400 transition-colors leading-tight max-w-[90%] mx-auto">
              {product.name}
            </h3>
          </div>

          {/* Rating Stars */}
          <div className="flex gap-1 justify-center mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className={i < 4 ? 'fill-gold-500 text-gold-500' : 'text-gray-500'} />
            ))}
            <span className="text-xl text-gray-400 font-body ml-1 font-bold">(24)</span>
          </div>

          {/* Price & Fake Discount */}
          <div className="flex items-center gap-3 mb-5 justify-center">
            <span className="text-white font-serif text-xl font-medium">${product.price.toFixed(2)}</span>
            <span className="text-gray-500 line-through text-xl font-body font-light">${(product.price * 1.2).toFixed(2)}</span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: '#D4AF37', color: '#000000' }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onAddToCart(product)}
          className="w-full group flex items-center justify-center gap-2 bg-transparent border border-gold-500/50 text-gold-400 px-6 py-3 rounded-full font-serif text-base tracking-wider font-bold transition-all duration-300 hover:shadow-[0_0_15px_rgba(212,175,55,0.3)]"
          aria-label={`Add ${product.name} to cart`}
        >
          <Plus size={14} className="group-hover:rotate-90 transition-transform duration-300" aria-hidden="true" /> Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
