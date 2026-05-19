import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag } from 'lucide-react';

const WishlistSidebar = ({ isOpen, onClose, items, onRemove, onAddToCart }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />

          {/* Sidebar */}
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 h-full w-full sm:w-[400px] glass-panel z-[70] flex flex-col overflow-hidden"
          >
            {/* Background Effect */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
              <img src="/bgEffect.avif" className="w-full h-full object-cover" alt="" />
            </div>

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-2xl font-serif text-white flex items-center gap-3">
                <Heart className="text-gold-400" /> Your Wishlist
              </h2>
              <button 
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
              >
                <X size={24} />
              </button>
            </div>

            {/* Wishlist Items */}
            <div className="relative z-10 flex-1 overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar">
              {items.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center opacity-50">
                  <Heart size={48} className="mb-4 text-gold-500" />
                  <p className="text-lg font-serif">Your wishlist is empty</p>
                  <button 
                    onClick={onClose}
                    className="mt-4 text-sm text-gold-400 uppercase tracking-widest hover:text-gold-300 transition-colors"
                  >
                    Continue Exploring
                  </button>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-20 h-24 object-cover rounded-md"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="text-sm font-serif text-white">{item.name}</h4>
                          <button 
                            onClick={() => onRemove(item.id)}
                            className="text-gray-500 hover:text-red-400 transition-colors"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <span className="text-gold-500 text-sm font-body">${item.price.toFixed(2)}</span>
                      </div>
                      
                      <button 
                        onClick={() => {
                          onAddToCart(item);
                          onRemove(item.id);
                        }}
                        className="mt-2 text-xs text-gold-400 uppercase tracking-widest flex items-center gap-2 hover:text-gold-300 transition-colors"
                      >
                        <ShoppingBag size={14} /> Move to Cart
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default WishlistSidebar;
