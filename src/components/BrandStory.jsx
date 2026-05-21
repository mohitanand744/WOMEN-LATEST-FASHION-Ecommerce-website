import { motion } from 'framer-motion';
import { scrollToSection } from '../utils/scroll';

const BrandStory = () => {
  return (
    <div className="bg-dark-800 py-24 relative overflow-hidden">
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
        <motion.div 
          animate={{ 
            y: [0, -40, 0],
            x: [0, 20, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute bottom-1/4 left-1/3 w-16 h-16 rounded-full bg-gradient-to-br from-gold-500/35 to-transparent backdrop-blur-md border border-gold-500/40"
        />
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
          className="relative h-[500px] rounded-2xl overflow-hidden"
        >
          <img 
            src="/section1.webp" 
            alt="Velvet Lumina Heritage" 
            className="w-full h-full object-cover"
            loading="lazy"
            width="800"
            height="1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-900/50 to-transparent"></div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: false }}
          className="flex flex-col items-start"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-gold-500"></div>
            <span className="text-gold-400 text-sm font-bold uppercase tracking-[0.4em] font-body">Our Story</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">Crafting the Essence <br/> of Modern Luxury</h2>
          <p className="text-gray-400 text-lg mb-6 font-body font-light leading-relaxed">
            Founded on the principles of timeless elegance and master craftsmanship, Velvet Lumina has been redefining luxury for the modern woman. Every piece in our collection is a testament to our dedication to quality, detail, and sophisticated design.
          </p>
          <p className="text-gray-400 text-lg mb-8 font-body font-light leading-relaxed">
            We believe that true style is effortless. Our masterfully crafted pieces are designed to elevate your everyday life, making you feel confident, empowered, and undeniably elegant.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('featured')}
            className="bg-transparent border border-white/20 hover:border-gold-500 hover:text-gold-400 text-white px-10 py-4 font-serif text-lg tracking-wider font-bold transition-all rounded-[2rem] hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            Discover Our Heritage
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default BrandStory;
