import { motion } from 'framer-motion';
import { scrollToSection } from '../utils/scroll';

const CATEGORIES = [
  {
    id: 1,
    title: 'Evening Wear',
    subtitle: 'Timeless Elegance',
    image: '/bannerImage1.webp',
    size: 'large'
  },
  {
    id: 2,
    title: 'Signature Bags',
    subtitle: 'Pure Luxury',
    image: '/section1.webp',
    size: 'small'
  },
  {
    id: 3,
    title: 'Accessories',
    subtitle: 'Finishing Touches',
    image: '/heroBG1.webp',
    size: 'small'
  },
  {
    id: 4,
    title: 'Haute Couture',
    subtitle: 'Parisian Style',
    image: '/section2.webp',
    size: 'small'
  },
  {
    id: 5,
    title: 'Summer Edit',
    subtitle: 'Resort Wear',
    image: '/product0.webp',
    size: 'small'
  }
];

const FeaturedGrid = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false }}
      className="container mx-auto px-6 py-20 relative overflow-hidden"
    >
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
      </div>

      <div className="relative z-10">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">Featured Collections</h2>
          <div className="w-24 h-1 bg-gold-500 rounded-full"></div>
        </div>

        {/* Adjusted grid for 5 items: 1 large, 4 small */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[800px]">
          {CATEGORIES.map((cat) => (
            <motion.div
              key={cat.id}
              whileHover={{ y: -5 }}
              className={`relative overflow-hidden rounded-2xl group ${
                cat.size === 'large' ? 'md:col-span-2 md:row-span-1' : 'col-span-1'
              } ${CATEGORIES.indexOf(cat) >= CATEGORIES.length - 2 ? 'hidden md:block' : ''}`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent z-10 opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <img 
                src={cat.image} 
                alt={cat.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
                <span className="text-gold-400 text-sm uppercase tracking-widest mb-2 font-body">{cat.subtitle}</span>
                <h3 className="text-3xl font-serif text-white mb-4">{cat.title}</h3>
                <motion.button
                  whileHover={{ x: 5 }}
                  onClick={() => scrollToSection('collection')}
                  className="text-white text-sm uppercase tracking-widest font-semibold flex items-center gap-2 hover:text-gold-400 transition-colors"
                >
                  Explore Now <span className="font-serif">→</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default FeaturedGrid;
