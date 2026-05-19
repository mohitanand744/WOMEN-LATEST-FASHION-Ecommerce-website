import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ChevronDown, Check, X, DollarSign } from 'lucide-react';
import { PRODUCTS } from '../data/products';

// Dynamically generate categories from real products
const CATEGORIES = ['All', ...new Set(PRODUCTS.map(p => p.category).filter(Boolean))];

const SORT_OPTIONS = [
  { label: 'Newest Arrivals', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-low' },
  { label: 'Price: High to Low', value: 'price-high' },
];

const FilterBar = ({ 
  activeCategory, 
  onCategoryChange, 
  activeSort, 
  onSortChange,
  activePrice,
  onPriceChange 
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Check if any filters are active
  const hasFilters = activeCategory !== 'all' || activePrice < 3000;

  return (
    <div className="w-full mb-12">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-6 pb-6 border-b border-white/5">
        {/* Category Tabs - Modern Scrollable */}
        <div className="w-full lg:w-auto overflow-hidden relative">
          <div className="flex overflow-x-auto no-scrollbar gap-3 py-1 px-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => onCategoryChange(cat.toLowerCase())}
                className={`px-8 py-3 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-500 border whitespace-nowrap ${
                  activeCategory.toLowerCase() === cat.toLowerCase()
                    ? 'bg-gold-500 border-gold-500 text-dark-900 shadow-[0_10px_25px_rgba(212,175,55,0.3)] scale-105'
                    : 'bg-dark-800 border-white/5 text-gray-500 hover:border-gold-500/40 hover:text-gold-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Filter & Sort Controls */}
        <div className="flex items-center gap-3 w-full lg:w-auto">
          {/* Clear All Button - Premium Minimal */}
          <AnimatePresence>
            {hasFilters && (
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onClick={() => {
                  onCategoryChange('all');
                  onPriceChange(3000);
                }}
                className="flex items-center gap-2 px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-gold-500 hover:text-white transition-all border border-gold-500/20 rounded-2xl hover:bg-gold-500/10 whitespace-nowrap"
                aria-label="Clear all active filters"
              >
                <X size={14} aria-hidden="true" />
                Clear
              </motion.button>
            )}
          </AnimatePresence>

          {/* Main Filter Button */}
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center gap-3 px-6 py-3 rounded-2xl border transition-all duration-500 group flex-1 lg:flex-none justify-center ${
              isFilterOpen 
                ? 'bg-gold-500 border-gold-500 text-dark-900' 
                : 'bg-dark-800 border-white/5 text-white hover:border-gold-500/30'
            }`}
            aria-label={isFilterOpen ? "Close filters" : "Open filters"}
            aria-expanded={isFilterOpen}
          >
            <SlidersHorizontal size={18} className={isFilterOpen ? 'text-dark-900' : 'text-gold-400 group-hover:rotate-180 transition-transform duration-700'} aria-hidden="true" />
            <span className="text-[11px] font-black uppercase tracking-[0.2em]">Filters</span>
          </button>

          {/* Sort Dropdown */}
          <div className="relative flex-1 lg:flex-none">
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="flex items-center justify-between gap-5 px-6 py-3 rounded-2xl bg-dark-800 border border-white/5 text-white hover:border-gold-500/30 transition-all duration-500 w-full"
              aria-label={`Sort products: ${SORT_OPTIONS.find(opt => opt.value === activeSort)?.label}`}
              aria-haspopup="listbox"
              aria-expanded={isSortOpen}
            >
              <span className="text-[11px] font-black uppercase tracking-[0.2em] truncate">
                {SORT_OPTIONS.find(opt => opt.value === activeSort)?.label}
              </span>
              <ChevronDown size={18} className={`text-gold-400 transition-transform duration-500 ${isSortOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>

            <AnimatePresence>
              {isSortOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsSortOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 15, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.98 }}
                    transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                    className="absolute right-0 mt-3 w-72 bg-dark-800 border border-gold-500/20 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 p-2"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => {
                          onSortChange(opt.value);
                          setIsSortOpen(false);
                        }}
                        className="flex items-center justify-between w-full px-5 py-4 text-left text-[11px] font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-gold-500/5 transition-all duration-300 group"
                      >
                        <span className={activeSort === opt.value ? 'text-gold-400' : 'text-gray-400 group-hover:text-white'}>
                          {opt.label}
                        </span>
                        {activeSort === opt.value && <Check size={14} className="text-gold-400" />}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Advanced Filter Panel */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden bg-dark-800/30 rounded-b-3xl"
          >
            <div className="py-12 px-2 grid grid-cols-1 md:grid-cols-3 gap-16 border-b border-white/5">
              {/* Price Range Slider */}
              <div className="flex flex-col">
                <div className="flex justify-between items-center mb-8">
                  <h4 className="text-white font-serif text-xl flex items-center gap-3">
                    <DollarSign size={20} className="text-gold-400" /> Price Range
                  </h4>
                  <span className="text-gold-400 font-black text-[13px] uppercase tracking-[0.2em] bg-gold-500/10 px-4 py-1.5 rounded-full border border-gold-500/20">Up to ${activePrice}</span>
                </div>
                <div className="px-1">
                  <label htmlFor="price-range" className="sr-only">Price Range</label>
                  <input 
                    id="price-range"
                    type="range"
                    min="0"
                    max="3000"
                    step="50"
                    value={activePrice}
                    onChange={(e) => onPriceChange(parseInt(e.target.value))}
                    className="w-full h-1 bg-dark-700 rounded-full appearance-none cursor-pointer accent-gold-500 hover:accent-gold-400 transition-all"
                  />
                  <div className="flex justify-between mt-5 text-[9px] text-gray-500 uppercase font-black tracking-[0.3em]">
                    <span>$0</span>
                    <span className="text-gray-700">|</span>
                    <span>$1500</span>
                    <span className="text-gray-700">|</span>
                    <span>$3000</span>
                  </div>
                </div>
              </div>

              {/* Materials Filter */}
              <div>
                <h4 className="text-white font-serif text-xl mb-8 flex items-center gap-3">
                  Materials
                </h4>
                <div className="flex flex-wrap gap-3">
                  {['Silk', 'Leather', 'Velvet', 'Cashmere', 'Gold Trim'].map(mat => (
                    <button key={mat} className="px-6 py-2.5 rounded-2xl bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:border-gold-500/30 hover:text-white transition-all duration-500">
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors Filter */}
              <div>
                <h4 className="text-white font-serif text-xl mb-8 flex items-center gap-3">
                  Signature Palette
                </h4>
                <div className="flex flex-wrap gap-5">
                  {[
                    { color: '#000000', name: 'Obsidian' },
                    { color: '#D4AF37', name: 'Gold' },
                    { color: '#8B0000', name: 'Crimson' },
                    { color: '#006400', name: 'Emerald' },
                    { color: '#F5F5DC', name: 'Ivory' }
                  ].map(item => (
                    <button 
                      key={item.color} 
                      className="group flex flex-col items-center gap-2"
                      aria-label={`Filter by color: ${item.name}`}
                    >
                      <div 
                        className="w-12 h-12 rounded-2xl border border-white/10 cursor-pointer transition-all duration-500 ring-offset-8 ring-offset-dark-900 group-hover:ring-2 group-hover:ring-gold-500 group-hover:scale-110 shadow-2xl"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-[8px] uppercase tracking-[0.3em] text-gray-600 font-black group-hover:text-gold-400 transition-colors">{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Filter Chips - Minimal & Premium */}
      <AnimatePresence>
        {hasFilters && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex flex-wrap gap-3 mt-8"
          >
            {activeCategory !== 'all' && (
              <span className="flex items-center gap-3 px-5 py-2 bg-gold-500/5 border border-gold-500/10 text-gold-500 text-[9px] font-black uppercase tracking-[0.3em] rounded-2xl group hover:border-gold-500/30 transition-all">
                {CATEGORIES.map(c => c.toLowerCase()).includes(activeCategory.toLowerCase()) 
                  ? `Category: ${activeCategory}`
                  : `Search: "${activeCategory}"`
                }
                <X size={12} className="cursor-pointer hover:text-white transition-colors" onClick={() => onCategoryChange('all')} />
              </span>
            )}
            {activePrice < 3000 && (
              <span className="flex items-center gap-3 px-5 py-2 bg-gold-500/5 border border-gold-500/10 text-gold-500 text-[9px] font-black uppercase tracking-[0.3em] rounded-2xl group hover:border-gold-500/30 transition-all">
                Price: Under ${activePrice}
                <X size={12} className="cursor-pointer hover:text-white transition-colors" onClick={() => onPriceChange(3000)} />
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FilterBar;
