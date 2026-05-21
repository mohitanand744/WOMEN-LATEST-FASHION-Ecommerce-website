import { Link, useNavigate } from 'react-router-dom';
import { scrollToSection } from '../utils/scroll';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone } from 'lucide-react';

const Footer = ({ onOpenSizeGuide }) => {
  const navigate = useNavigate();

  const handleScrollClick = (id) => {
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToSection(id), 100);
    } else {
      scrollToSection(id);
    }
  };
  return (
    <footer className="border-t border-white/10 bg-dark-800 py-16 mt-20 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
        <img src="/bgEffect.avif" className="w-full h-full object-cover" alt="" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-y-12 gap-x-8 mb-12">
          {/* Brand Col */}
          <div className="flex flex-col items-start col-span-2 lg:col-span-1">
            <Link
              to="/"
              onClick={() => handleScrollClick('home')}
              className="text-xl xl:text-2xl font-serif text-white tracking-widest mb-4 hover:text-gold-500 transition-colors text-left"
            >
              VELVET<span className="text-gold-500">LUMINA</span>
            </Link>
            <p className="text-gray-100 font-body text-md mb-6 max-w-xs">
              Redefining luxury for the modern woman. Timeless elegance and master craftsmanship.
            </p>
            <div className="mb-4">
              <p className="text-gold-500 text-xs font-bold uppercase tracking-[0.2em] mb-2">Follow Us</p>
              <div className="h-[2px] w-12 bg-gold-500" />
            </div>
            <div className="flex gap-4">
              <motion.a
                whileHover={{ y: -3 }}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-100 hover:text-gold-500 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-100 hover:text-gold-500 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-100 hover:text-gold-500 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-1 .5-2 1a5 5 0 0 0-7.5 4c0 .5.1 1 .1 1s-5.5-.5-8-4a5 5 0 0 0 1.5 6.5s-1 0-2-.5a5 5 0 0 0 4 5s-1.5.5-3 0a5 5 0 0 0 4.5 3.5s-3 2-7 1.5c2 1 4.5 1.5 7 1.5 8.5 0 13.5-7 13.5-13.5s0-.5 0-.5s1-1 1.5-1.5z"></path></svg>
              </motion.a>
              <motion.a
                whileHover={{ y: -3 }}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-100 hover:text-gold-500 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.14 1 12 1 12s0 3.86.42 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.86 23 12 23 12s0-3.86-.42-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg>
              </motion.a>
            </div>
          </div>

          {/* Sections Col */}
          <div>
            <div className="mb-6">
              <h4 className="text-gold-500 font-serif text-lg mb-2">Explore</h4>
              <div className="h-[2px] w-12 bg-gold-500" />
            </div>
            <ul className="text-gray-100 text-md font-body space-y-3 flex flex-col items-start">
              <li><button onClick={() => handleScrollClick('home')} className="hover:text-gold-500 transition-colors">Home</button></li>
              <li><button onClick={() => handleScrollClick('categories')} className="hover:text-gold-500 transition-colors">Categories</button></li>
              <li><button onClick={() => handleScrollClick('campaign')} className="hover:text-gold-500 transition-colors">Sisterhood</button></li>
              <li><button onClick={() => handleScrollClick('featured')} className="hover:text-gold-500 transition-colors">Featured</button></li>
              <li><button onClick={() => handleScrollClick('collection')} className="hover:text-gold-500 transition-colors">Collection</button></li>
              <li><Link to="/about" className="hover:text-gold-500 transition-colors">About Us</Link></li>
              <li><button onClick={() => handleScrollClick('trending')} className="hover:text-gold-500 transition-colors">Trending</button></li>
            </ul>
          </div>

          {/* Support Col */}
          <div>
            <div className="mb-6">
              <h4 className="text-gold-500 font-serif text-lg mb-2">Support</h4>
              <div className="h-[2px] w-12 bg-gold-500" />
            </div>
            <ul className="text-gray-100 text-md font-body space-y-3 flex flex-col items-start">
              <li><button onClick={() => handleScrollClick('faqs')} className="hover:text-gold-500 transition-colors">FAQs</button></li>
              <li>
                <button
                  onClick={onOpenSizeGuide}
                  className="hover:text-gold-500 transition-colors text-left"
                >
                  Size Guide
                </button>
              </li>
            </ul>
          </div>



          {/* Legal Col */}
          <div>
            <div className="mb-6">
              <h4 className="text-gold-500 font-serif text-lg mb-2">Legal</h4>
              <div className="h-[2px] w-12 bg-gold-500" />
            </div>
            <ul className="text-gray-100 text-md font-body space-y-3 flex flex-col items-start">
              <li><Link to="/terms" className="hover:text-gold-500 transition-colors">Terms & Conditions</Link></li>
              <li><Link to="/privacy" className="hover:text-gold-500 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/cookie" className="hover:text-gold-500 transition-colors">Cookie Policy</Link></li>
              <li><Link to="/shipping" className="hover:text-gold-500 transition-colors">Shipping Policy</Link></li>
              <li><Link to="/returns" className="hover:text-gold-500 transition-colors">Return & Refund Policy</Link></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div className="col-span-2 lg:col-span-1">
            <div className="mb-8">
              <h4 className="text-gold-500 font-serif text-lg mb-2 uppercase tracking-widest">Contact</h4>
              <div className="h-[2px] w-12 bg-gold-500" />
            </div>
            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl border border-gold-500/20 bg-gold-500/5 flex items-center justify-center transition-colors group-hover:bg-gold-500/10">
                  <Mail size={20} className="text-gold-500" />
                </div>
                <div>
                  <p className="text-white font-serif text-lg leading-none mb-1">Email Us</p>
                  <a href="mailto:contact@velvetlumina.com" className="text-gray-400 text-sm hover:text-white transition-colors">
                    contact@velvetlumina.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl border border-gold-500/20 bg-gold-500/5 flex items-center justify-center transition-colors group-hover:bg-gold-500/10">
                  <Phone size={20} className="text-gold-500" />
                </div>
                <div>
                  <p className="text-white font-serif text-lg leading-none mb-1">Call Us</p>
                  <a href="tel:+1-844-827-9801" className="text-gray-400 text-sm hover:text-white transition-colors">
                    +1-844-827-9801
                  </a>
                </div>
              </div>

              {/* Visit */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl border border-gold-500/20 bg-gold-500/5 flex items-center justify-center transition-colors group-hover:bg-gold-500/10 mt-1">
                  <MapPin size={20} className="text-gold-500" />
                </div>
                <div>
                  <p className="text-white font-serif text-lg leading-none mb-1">Visit Us</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    721 Fifth Avenue, <br />
                    New York, NY 10022, USA
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-200 text-sm font-body">
            &copy; {new Date().getFullYear()} <span className='font-bold text-white uppercase tracking-wider'>Velvet</span><span className="text-gold-500 font-bold uppercase tracking-wider">Lumina</span>. All rights reserved.
          </p>

          <div className="flex items-center grayscale-[0.2] hover:grayscale-0 transition-all duration-300 opacity-80 hover:opacity-100">
            <img
              src="/paymentCards.png"
              alt="Payment Methods"
              className="h-6 w-auto object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
