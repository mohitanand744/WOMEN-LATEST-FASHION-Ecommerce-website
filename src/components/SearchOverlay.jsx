import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ChevronRight, Star, Tag, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../data/products';

const SearchOverlay = ({ isOpen, onClose, onSearch }) => {
  const [query, setQuery] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Generate suggestions based on query
  const suggestions = useMemo(() => {
    if (!query.trim()) {
      // Default suggestions when empty
      const categories = [...new Set(PRODUCTS.map(p => p.category))].slice(0, 3);
      const recentProducts = PRODUCTS.slice(0, 2);
      return [
        ...categories.map(c => ({ id: `cat-${c}`, text: c, type: 'Category' })),
        ...recentProducts.map(p => ({ id: `prod-${p.id}`, text: p.name, type: 'Product' }))
      ];
    }

    const lowerQuery = query.toLowerCase();
    
    // Filter categories
    const categories = [...new Set(PRODUCTS.map(p => p.category))]
      .filter(c => c.toLowerCase().includes(lowerQuery))
      .map(c => ({ id: `cat-${c}`, text: c, type: 'Category' }));

    // Filter products
    const products = PRODUCTS
      .filter(p => p.name.toLowerCase().includes(lowerQuery))
      .map(p => ({ id: `prod-${p.id}`, text: p.name, type: 'Product', image: p.image }));

    return [...categories, ...products].slice(0, 8);
  }, [query]);

  const handleItemClick = (item) => {
    if (onSearch) {
      if (item.type === 'Category') {
        onSearch(item.text.toLowerCase());
      } else {
        // For product search, we might want to filter by the exact name or just show it
        onSearch(item.text); 
      }
    }
    onClose();
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="search-heading"
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-dark-900/90 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Search Modal */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-full max-w-2xl bg-dark-800 rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden flex flex-col"
          >
            {/* Input Header */}
            <div className="flex items-center gap-4 p-6 border-b border-white/5">
              <label htmlFor="global-search" className="sr-only">Search products</label>
              <Search className="text-gold-500" size={24} aria-hidden="true" />
              <input 
                id="global-search"
                autoFocus
                type="text"
                placeholder="Search for fashion, accessories..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && query.trim()) {
                    onSearch(query);
                    onClose();
                  }
                }}
                className="flex-1 bg-transparent text-white text-xl outline-none placeholder-gray-600 font-body"
              />
              <button 
                onClick={onClose}
                className="text-gray-500 hover:text-white px-3 py-1 text-[13px] border border-white/10 rounded bg-white/5 transition-colors uppercase tracking-[0.2em] font-bold"
              >
                ESC
              </button>
            </div>

            {/* Suggestions Body */}
            <div className="p-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
              <h3 id="search-heading" className="text-[13px] uppercase tracking-[0.3em] text-gold-500/60 mb-4 px-3 font-bold">
                {query ? 'Results' : 'Recommended For You'}
              </h3>
              
              <div className="flex flex-col gap-1">
                {suggestions.length > 0 ? (
                  suggestions.map((item) => (
                    <motion.button
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      whileHover={{ x: 5, backgroundColor: 'rgba(212,175,55,0.05)' }}
                      className="flex items-center justify-between p-4 rounded-xl group transition-all text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-dark-700 flex items-center justify-center border border-white/5 overflow-hidden">
                          {item.type === 'Product' && item.image ? (
                            <img src={item.image} alt="" className="w-full h-full object-cover" />
                          ) : item.type === 'Category' ? (
                            <Tag size={18} className="text-gold-500/50" />
                          ) : (
                            <ShoppingBag size={18} className="text-gold-500/50" />
                          )}
                        </div>
                        <div>
                          <span className="text-gray-200 group-hover:text-white font-body text-lg block leading-tight">
                            {item.text}
                          </span>
                          <span className="text-[13px] text-gray-500 uppercase tracking-widest font-bold">
                            {item.type}
                          </span>
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-gray-700 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                    </motion.button>
                  ))
                ) : (
                  <div className="py-12 text-center">
                    <p className="text-gray-500 font-body">No matches found for "{query}"</p>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/5 bg-black/40 flex items-center justify-between">
              <div className="flex gap-4">
                <span className="text-[13px] text-gray-600 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500" /> Enter to search
                </span>
                <span className="text-[13px] text-gray-600 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500" /> Esc to close
                </span>
              </div>
              <span className="text-[13px] text-gray-500 flex items-center gap-2">
                Powered by <span className="font-bold font-serif tracking-widest uppercase">
                  <span className="text-gold-400">Velvet</span> <span className="text-white">Lumina</span>
                </span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;
