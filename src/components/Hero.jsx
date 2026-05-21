import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HERO_IMAGES = [
  "/heroBG1.webp",
  "/heroBG2.webp",
  "/heroBG3.webp"
];

const Hero = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-dark-900">
      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence>
          <motion.img
            key={currentImageIndex}
            src={HERO_IMAGES[currentImageIndex]}
            alt="Velvet Lumina Fashion"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.7, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="w-full h-full object-cover absolute inset-0"
            loading="eager"
            fetchpriority="high"
          />
        </AnimatePresence>
        {/* Dark overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/40 to-transparent z-10 pointer-events-none"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10 flex flex-col justify-end md:justify-center h-full pb-20 md:pb-0 md:pt-20">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: { staggerChildren: 0.15, delayChildren: 0.2 }
            }
          }}
          className="max-w-2xl md:bg-black/30 md:backdrop-blur-2xl md:p-10 rounded-[2.5rem] md:border md:border-white/5 md:shadow-2xl relative md:overflow-hidden"
        >
          {/* Subtle glow behind text - Only on desktop */}
          <div className="hidden md:block absolute top-0 right-0 w-32 h-32 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

          <motion.div
            variants={{ hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
            className="flex items-center gap-3 mb-6 md:mb-5"
          >
            <div className="h-[1.5px] w-12 bg-gold-500" />
            <span className="text-gold-400 text-[13px] md:text-[14px] font-black uppercase tracking-[0.4em] md:tracking-[0.5em]">
              Autumn / Winter {new Date().getFullYear()}
            </span>
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }}
            className="text-[2.75rem] sm:text-6xl md:text-7xl font-serif text-white leading-[1.1] md:leading-[1.05] mb-6 tracking-tight md:tracking-normal"
          >
            Elegance in <br />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-gold-500 to-yellow-100">
              Every Motion
            </span>
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 1 } } }}
            className="text-gray-300 md:text-gray-400 text-base md:text-lg mb-10 md:mb-10 max-w-lg leading-relaxed font-body font-medium opacity-90 md:opacity-80"
          >
            Redefining the standard of modern luxury. Experience masterfully crafted pieces designed to elevate the sophisticated lifestyle.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
            className="flex flex-col sm:flex-row gap-5 md:gap-4 w-full sm:w-auto"
          >
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.getElementById('collection').scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-10 py-4 bg-gold-500 text-dark-900 font-serif text-lg font-black tracking-wider transition-all rounded-full md:rounded-2xl shadow-xl hover:shadow-gold-500/20"
            >
              Shop Collection
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.1)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => document.getElementById('featured').scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-4 bg-transparent border border-white/20 hover:border-gold-500/30 text-white font-serif text-lg font-black tracking-wider transition-all rounded-full md:rounded-2xl backdrop-blur-md"
            >
              View Lookbook
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="hidden absolute bottom-10 left-1/2 -translate-x-1/2 md:flex flex-col items-center gap-2 z-10"
      >
        <span className="text-md uppercase tracking-widest text-gray-400 font-body">Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
          <motion.div
            animate={{ y: [0, 48, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-1/2 bg-gold-400"
          ></motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
