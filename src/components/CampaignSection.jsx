import { motion } from 'framer-motion';
import { scrollToSection } from '../utils/scroll';

const CampaignSection = () => {
  return (
    <div className="w-full relative overflow-hidden py-24">
      {/* Background Effect - Full Width */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <img src="/bgEffect.avif" className="w-full h-full object-cover" alt="" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Images Side */}
          <div className="md:col-span-7 grid grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: false }}
              className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl border border-white/5"
            >
              <img 
                src="/section3.webp" 
                alt="Sisterhood Twins cloth 1" 
                className="w-full h-full object-cover"
                loading="lazy"
                width="800"
                height="1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: false }}
              className="relative rounded-2xl overflow-hidden aspect-[4/5] mt-12 shadow-2xl border border-white/5"
            >
              <img 
                src="/section4.webp" 
                alt="Sisterhood Twins cloth 2" 
                className="w-full h-full object-cover"
                loading="lazy"
                width="800"
                height="1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent"></div>
            </motion.div>
          </div>

          {/* Text Side */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: false }}
            className="md:col-span-5 flex flex-col items-start"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-gold-500"></div>
              <span className="text-gold-400 text-sm font-bold uppercase tracking-[0.4em] font-body">Sisterhood Edit</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">The Sisterhood <br/> of Style</h2>
            <p className="text-gray-400 text-lg mb-6 font-body font-light leading-relaxed">
              Style is more than what you wear; it's a statement of who you are and who you stand with. Our latest Sisterhood Twins cloth celebrates the power of collective elegance and the bonds that connect us.
            </p>
            <p className="text-gray-400 text-lg mb-8 font-body font-light leading-relaxed">
              Discover pieces designed to be shared, admired, and remembered. Join the movement of modern luxury.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection('collection')}
              className="bg-gradient-to-r from-gold-500 to-yellow-300 text-black px-10 py-4 font-serif text-lg tracking-wider font-bold transition-all rounded-[2rem] shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
            >
              Explore The Edit
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CampaignSection;
