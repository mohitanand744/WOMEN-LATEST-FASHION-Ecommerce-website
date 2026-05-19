import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ isLoading }) => {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
          className="fixed inset-0 z-[9999] bg-dark-900 flex flex-col items-center justify-center"
        >
          {/* Logo Animation */}
          <div className="relative mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              {/* Brand Favicon */}
              <motion.img
                src="/favicon.png"
                alt="Velvet Lumina"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="w-52 h-52 rounded-2xl mb-6 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]"
              />

              <h1 className="text-xl md:text-4xl font-serif tracking-[0.3em] text-white flex items-center gap-2">
                VELVET <span className="text-gold-500">LUMINA</span>
              </h1>
              <div className="h-[1px] w-32 bg-gold-500/50 mt-4 overflow-hidden relative">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 bg-gold-500 shadow-[0_0_10px_#D4AF37]"
                />
              </div>
            </motion.div>
          </div>

          {/* Spinner */}
          <div className="relative w-24 h-24">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-white/5 border-t-gold-500"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 rounded-full border-2 border-white/5 border-b-gold-500/50"
            />
          </div>

          {/* Progress Percentage (Simulated) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12 overflow-hidden"
          >
            <span className="text-[15px] text-gray-500 uppercase tracking-[0.5em] font-bold">
              Crafting Excellence
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
