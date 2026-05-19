import { useState, useEffect } from 'react';
import { Menu, Heart, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import SearchOverlay from './SearchOverlay';
import { scrollToSection } from '../utils/scroll';

const CustomSearchIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="11" cy="11" r="7"></circle>
    <line x1="20" y1="20" x2="16" y2="16"></line>
  </svg>
);

const CustomBagIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M7 8L9 4H15L17 8" />
    <path d="M5 8H19V18C19 19.1046 18.1046 20 17 20H7C5.89543 20 5 19.1046 5 18V8Z" />
    <path d="M9 11C9 12.6569 10.3431 14 12 14C13.6569 14 15 12.6569 15 11" />
  </svg>
);

const LEFT_MENU_ITEMS = [
  { title: 'Home', targetId: 'home' },
  { title: 'Categories', targetId: 'categories' },
  { title: 'New Arrivals', targetId: 'collection' },
];

const RIGHT_MENU_ITEMS = [
  { title: 'Featured', targetId: 'featured' },
  { title: 'Collection', targetId: 'collection' },
  { title: 'Our Story', targetId: 'story' },
  { title: 'Trending', targetId: 'trending' },
];

const Navbar = ({ cartItemCount, onOpenCart, wishlistCount, onOpenWishlist, setProductFilter }) => {
  const navigate = useNavigate();

  const handleMenuClick = (targetId) => {
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToSection(targetId), 100);
    } else {
      scrollToSection(targetId);
    }
    setIsMobileMenuOpen(false);
  };
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-dark py-4 border-none' : 'bg-transparent py-6 border-none'
          }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center relative">
          {/* Left Menus & Hamburger */}
          <div className="flex items-center gap-6 flex-1">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-300 hover:text-white transition-colors lg:hidden"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
            <div className="hidden lg:flex items-center gap-6 font-body">
              {LEFT_MENU_ITEMS.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleMenuClick(item.targetId)}
                  className="text-gray-300 hover:text-gold-400 transition-colors uppercase tracking-widest text-xs font-semibold"
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

          {/* Centered Logo */}
          <Link
            to="/"
            onClick={() => handleMenuClick('home')}
            className=" text-md md:text-2xl font-serif text-white tracking-widest flex-shrink-0  text-left md:text-center mx-4"
          >
            VELVET<span className="text-gold-400">LUMINA</span>
          </Link>

          {/* Right Menus & Icons */}
          <div className="flex items-center gap-6 flex-1 justify-end">
            <div className="hidden lg:flex items-center gap-6 font-body mr-4">
              {RIGHT_MENU_ITEMS.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleMenuClick(item.targetId)}
                  className="text-gray-300 hover:text-gold-400 transition-colors uppercase tracking-widest text-xs font-semibold"
                >
                  {item.title}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsSearchOpen(true)}
                className="text-gray-300 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all hidden md:block"
                aria-label="Search products"
              >
                <CustomSearchIcon className="w-[26px] h-[26px]" aria-hidden="true" />
              </motion.button>

              {/* Wishlist Icon */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenWishlist}
                className="text-gray-300 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all relative"
                aria-label={`View wishlist, ${wishlistCount} items`}
              >
                <Heart size={24} strokeWidth={1.25} aria-hidden="true" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold-500 text-dark-900 text-[11px] font-bold font-sans min-w-[20px] h-[20px] px-1 flex items-center justify-center rounded-full leading-none shadow-xl border border-dark-900/10">
                    {wishlistCount}
                  </span>
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenCart}
                className="text-gray-300 hover:text-white hover:bg-white/10 p-2 rounded-full transition-all relative"
                aria-label={`View cart, ${cartItemCount} items`}
              >
                <CustomBagIcon className="w-[26px] h-[26px]" aria-hidden="true" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-gold-500 text-dark-900 text-[11px] font-bold font-sans min-w-[20px] h-[20px] px-1 flex items-center justify-center rounded-full leading-none shadow-xl border border-dark-900/10">
                    {cartItemCount}
                  </span>
                )}
              </motion.button>
            </div>
          </div>

        </div>
      </motion.nav>

      {/* Mobile Menu Full-Screen Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-dark-900 flex flex-col lg:hidden overflow-hidden"
          >
            {/* Floating Gold Glassmorphic Bubbles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
              <motion.div 
                animate={{ 
                  y: [0, -60, 0],
                  x: [0, 30, 0],
                  scale: [1, 1.1, 1],
                  rotate: [0, 45, 0]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/4 -left-20 w-60 h-60 rounded-full bg-gradient-to-br from-gold-500/30 to-transparent backdrop-blur-md border border-gold-500/40"
              />
              <motion.div 
                animate={{ 
                  y: [0, -100, 0],
                  x: [0, -40, 0],
                  scale: [1, 0.9, 1],
                  rotate: [0, -45, 0]
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute top-1/2 -right-20 w-48 h-48 rounded-full bg-gradient-to-br from-gold-500/20 to-transparent backdrop-blur-md border border-gold-500/30"
              />
              <motion.div 
                animate={{ 
                  y: [0, -40, 0],
                  x: [0, 20, 0],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }}
                className="absolute bottom-1/4 left-1/3 w-32 h-32 rounded-full bg-gradient-to-br from-gold-500/35 to-transparent backdrop-blur-md border border-gold-500/40"
              />
            </div>
            {/* Menu Header */}
            <div className="relative z-10 flex justify-between items-center px-6 py-6 border-b border-white/5">
              <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-2xl font-serif text-white tracking-widest">
                VELVET<span className="text-gold-400">LUMINA</span>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-white hover:bg-white/10 rounded-full transition-all"
              >
                <X size={28} />
              </button>
            </div>

            {/* Menu Links */}
            <div className="relative z-10 flex-1 flex flex-col justify-center px-10">
              <motion.div
                initial="hidden"
                animate="show"
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                  }
                }}
                className="space-y-8"
              >
                {[...LEFT_MENU_ITEMS, ...RIGHT_MENU_ITEMS].map((item, idx) => (
                  <motion.button
                    key={idx}
                    variants={{
                      hidden: { opacity: 0, x: 20 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.5 } }
                    }}
                    whileTap={{ scale: 0.95, x: 10 }}
                    onClick={() => handleMenuClick(item.targetId)}
                    className="group flex flex-col items-start w-full"
                  >
                    <span className="text-4xl sm:text-5xl font-serif text-white group-hover:text-gold-500 transition-colors tracking-tight mb-3">
                      {item.title}
                    </span>
                    <div className="h-[2px] w-24 group-hover:w-full transition-all duration-300 group-hover:bg-gold-500 group-hover:scale-110" />
                  </motion.button>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSearch={setProductFilter}
      />
    </>
  );
};

export default Navbar;
