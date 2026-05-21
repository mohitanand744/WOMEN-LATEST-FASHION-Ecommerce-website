import { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import CartSidebar from './components/CartSidebar';
import WishlistSidebar from './components/WishlistSidebar';
import FeaturedGrid from './components/FeaturedGrid';
import BrandStory from './components/BrandStory';
import TrendingSlider from './components/TrendingSlider';
import Newsletter from './components/Newsletter';
import CategorySlider from './components/CategorySlider';
import Testimonials from './components/Testimonials';
import CampaignSection from './components/CampaignSection';
import FAQs from './components/FAQs';
import Footer from './components/Footer';

// Import New Pages with lazy loading
const TermsPage = lazy(() => import('./components/TermsPage'));
const PrivacyPage = lazy(() => import('./components/PrivacyPage'));
const ContactPage = lazy(() => import('./components/ContactPage'));
const CookiePage = lazy(() => import('./components/CookiePage'));
const ShippingPage = lazy(() => import('./components/ShippingPage'));
const ReturnPage = lazy(() => import('./components/ReturnPage'));
const AboutPage = lazy(() => import('./components/AboutPage'));
import SizeGuideModal from './components/SizeGuideModal';
import FilterBar from './components/FilterBar';
import Loader from './components/Loader';

import { PRODUCTS } from './data/products';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [productFilter, setProductFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState(3000);
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Load initial state from localStorage
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [wishlistItems, setWishlistItems] = useState(() => {
    const savedWishlist = localStorage.getItem('wishlist');
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // Persist state to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Handle hash scroll on route change or initial load
  useEffect(() => {
    if (location.hash) {
      const timer = setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location]);

  const addToCart = (product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const toggleWishlist = (product) => {
    setWishlistItems(prev => {
      const isExisting = prev.find(item => item.id === product.id);
      if (isExisting) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const removeFromWishlist = (productId) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const wishlistCount = wishlistItems.length;

  // Filter & Sort products
  const filteredProducts = (productFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p =>
      (p.category && p.category.toLowerCase() === productFilter.toLowerCase()) ||
      (p.name && p.name.toLowerCase().includes(productFilter.toLowerCase()))
    ))
    .filter(p => p.price <= priceRange)
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return b.id - a.id;
    });

  const openCart = () => {
    setIsWishlistOpen(false);
    setIsCartOpen(true);
  };

  const openWishlist = () => {
    setIsCartOpen(false);
    setIsWishlistOpen(true);
  };

  return (
    <div className="min-h-screen bg-dark-900 text-gray-200 overflow-x-hidden relative scroll-smooth">
      <Loader isLoading={isLoading} />
      
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Navbar
            cartItemCount={cartItemCount}
            onOpenCart={openCart}
            wishlistCount={wishlistCount}
            onOpenWishlist={openWishlist}
            setProductFilter={setProductFilter}
          />

          <main>
            <Routes>
              <Route path="/" element={
                <>
                  <div id="home"><Hero /></div>

                  {/* Section: Category Slider */}
                  <div id="categories"><CategorySlider /></div>

                  {/* Section: Campaign */}
                  <div id="campaign"><CampaignSection /></div>

                  {/* Section: Featured Grid */}
                  <div id="featured"><FeaturedGrid /></div>

                  {/* Section: Latest Collection */}
                  <div className="container mx-auto px-6 py-20" id="collection">
                    <div className="flex flex-col items-center mb-16">
                      <div className="flex items-center gap-4 mb-2">
                        <div className="h-[1px] w-12 bg-gold-500"></div>
                        <span className="text-gold-400 text-sm font-bold uppercase tracking-[0.4em] font-body">Shop</span>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">
                        {productFilter === 'all' ? 'Latest Collection' : productFilter.charAt(0).toUpperCase() + productFilter.slice(1)}
                      </h2>
                      <div className="w-24 h-1 bg-gold-500 rounded-full"></div>
                    </div>

                    <FilterBar
                      activeCategory={productFilter}
                      onCategoryChange={setProductFilter}
                      activeSort={sortBy}
                      onSortChange={setSortBy}
                      activePrice={priceRange}
                      onPriceChange={setPriceRange}
                    />
                    {filteredProducts.length > 0 ? (
                      <ProductGrid 
                        products={filteredProducts} 
                        onAddToCart={addToCart} 
                        onAddToWishlist={toggleWishlist} 
                        wishlistItems={wishlistItems}
                      />
                    ) : (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="py-20 text-center"
                      >
                        <p className="text-gray-500 text-xl font-body mb-4">No products match your current filters.</p>
                        <button
                          onClick={() => { setProductFilter('all'); setPriceRange(2500); }}
                          className="text-gold-400 border-b border-gold-500 hover:text-white hover:border-white transition-all uppercase tracking-widest text-sm"
                        >
                          Reset All Filters
                        </button>
                      </motion.div>
                    )}
                  </div>

                  {/* Section: Brand Story */}
                  <div id="story"><BrandStory /></div>

                  {/* Section: Trending Now */}
                  <div id="trending">
                    <TrendingSlider 
                      onAddToCart={addToCart} 
                      onAddToWishlist={toggleWishlist}
                      wishlistItems={wishlistItems}
                    />
                  </div>

                  {/* Section: Testimonials */}
                  <div id="testimonials"><Testimonials /></div>

                  {/* Section: FAQs */}
                  <div id="faqs"><FAQs /></div>

                  {/* Section: Newsletter */}
                  <div id="newsletter"><Newsletter /></div>
                </>
              } />

              <Route path="/terms" element={<Suspense fallback={<div className="h-screen flex items-center justify-center text-gold-500">Loading...</div>}><TermsPage /></Suspense>} />
              <Route path="/privacy" element={<Suspense fallback={<div className="h-screen flex items-center justify-center text-gold-500">Loading...</div>}><PrivacyPage /></Suspense>} />
              <Route path="/contact" element={<Suspense fallback={<div className="h-screen flex items-center justify-center text-gold-500">Loading...</div>}><ContactPage /></Suspense>} />
              <Route path="/cookie" element={<Suspense fallback={<div className="h-screen flex items-center justify-center text-gold-500">Loading...</div>}><CookiePage /></Suspense>} />
              <Route path="/shipping" element={<Suspense fallback={<div className="h-screen flex items-center justify-center text-gold-500">Loading...</div>}><ShippingPage /></Suspense>} />
              <Route path="/returns" element={<Suspense fallback={<div className="h-screen flex items-center justify-center text-gold-500">Loading...</div>}><ReturnPage /></Suspense>} />
              <Route path="/about" element={<Suspense fallback={<div className="h-screen flex items-center justify-center text-gold-500">Loading...</div>}><AboutPage /></Suspense>} />
            </Routes>
          </main>

          <Footer onOpenSizeGuide={() => setIsSizeGuideOpen(true)} />

          <SizeGuideModal
            isOpen={isSizeGuideOpen}
            onClose={() => setIsSizeGuideOpen(false)}
          />

          <CartSidebar
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            items={cartItems}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
            total={cartTotal}
          />

          <WishlistSidebar
            isOpen={isWishlistOpen}
            onClose={() => setIsWishlistOpen(false)}
            items={wishlistItems}
            onRemove={removeFromWishlist}
            onAddToCart={addToCart}
          />
        </motion.div>
      )}
    </div>
  );
}

export default App;
