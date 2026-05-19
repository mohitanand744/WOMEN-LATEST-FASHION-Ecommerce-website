import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

const Newsletter = () => {
  const [showToast, setShowToast] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() === '') return;
    
    setShowToast(true);
    setEmail('');
    
    // Hide toast after 3 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <div className="w-full relative overflow-hidden py-20">
      {/* Background Effect - Full Width */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <img src="/bgEffect.avif" className="w-full h-full object-cover" alt="" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: false }}
          className="glass-dark p-12 md:p-20 rounded-[2rem] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden backdrop-blur-xl flex flex-col items-center text-center"
        >
          <div className="relative z-10 flex flex-col items-center text-center w-full">
            {/* subtle shine effect on glass */}
            <div className="absolute top-0 -left-[100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 animate-[shine_6s_infinite]"></div>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-gold-500"></div>
              <span className="text-gold-400 text-sm font-bold uppercase tracking-[0.4em] font-body">Newsletter</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Join the Inner Circle</h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl font-body font-light">
              Subscribe to receive early access to new collections, exclusive events, and the latest trends in luxury fashion.
            </p>

            <form className="w-full max-w-md flex flex-col sm:flex-row gap-4" onSubmit={handleSubmit}>
              <input 
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 transition-colors font-body"
                required
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-gradient-to-r from-gold-500 to-yellow-300 text-black px-8 py-4 rounded-full font-serif font-bold tracking-wider hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Custom Visually Appealing Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
            exit={{ opacity: 0, y: 20, scale: 0.9, x: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-10 right-10 z-[100] glass-dark border border-gold-500/50 p-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] flex items-center gap-5 max-w-sm"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500 to-yellow-300 flex items-center justify-center text-black flex-shrink-0 shadow-[0_0_15px_rgba(212,175,55,0.5)]">
              <Check size={24} strokeWidth={3} />
            </div>
            <div>
              <h4 className="text-white font-serif text-lg font-bold mb-1">Welcome Aboard!</h4>
              <p className="text-gray-400 text-sm font-body">You have successfully joined our Inner Circle.</p>
            </div>
            
            {/* Ambient glow behind toast */}
            <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 to-transparent rounded-2xl blur-lg -z-10"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Newsletter;
