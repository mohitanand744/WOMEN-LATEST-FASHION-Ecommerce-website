import { motion, AnimatePresence } from 'framer-motion';

const SizeGuideModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-dark-900/80 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-dark-800 border border-gold-500/30 rounded-3xl overflow-hidden shadow-2xl z-10"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-dark-800 to-dark-700 p-8 border-b border-white/10 flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-serif text-white mb-1">Size Guide</h2>
              <p className="text-gold-400 text-sm uppercase tracking-widest font-body">Find your perfect fit</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>

          {/* Table Container */}
          <div className="p-8 overflow-x-auto">
            <table className="w-full text-left font-body text-gray-200">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-4 font-serif text-gold-400">Size</th>
                  <th className="py-4">Bust (in)</th>
                  <th className="py-4">Waist (in)</th>
                  <th className="py-4">Hips (in)</th>
                  <th className="py-4">EU Size</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-4 font-bold text-white">XS</td>
                  <td className="py-4">31-33</td>
                  <td className="py-4">24-25</td>
                  <td className="py-4">34-35</td>
                  <td className="py-4">34</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-4 font-bold text-white">S</td>
                  <td className="py-4">34-35</td>
                  <td className="py-4">26-27</td>
                  <td className="py-4">36-37</td>
                  <td className="py-4">36</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-4 font-bold text-white">M</td>
                  <td className="py-4">36-38</td>
                  <td className="py-4">28-30</td>
                  <td className="py-4">38-40</td>
                  <td className="py-4">38</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-4 font-bold text-white">L</td>
                  <td className="py-4">39-41</td>
                  <td className="py-4">31-33</td>
                  <td className="py-4">41-43</td>
                  <td className="py-4">40</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-4 font-bold text-white">XL</td>
                  <td className="py-4">42-44</td>
                  <td className="py-4">34-36</td>
                  <td className="py-4">44-46</td>
                  <td className="py-4">42</td>
                </tr>
              </tbody>
            </table>

            <div className="mt-8 p-6 bg-gold-500/5 rounded-2xl border border-gold-500/10">
              <h4 className="text-white font-serif mb-2">Measurement Tips</h4>
              <ul className="text-sm text-gray-400 space-y-2 list-disc list-inside">
                <li>Bust: Measure around the fullest part of your chest.</li>
                <li>Waist: Measure around the narrowest part of your waistline.</li>
                <li>Hips: Measure around the fullest part of your hips.</li>
                <li>If you're between sizes, we recommend choosing the larger size for a better fit.</li>
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-dark-900/50 p-6 border-t border-white/10 flex justify-end">
            <button
              onClick={onClose}
              className="px-8 py-3 bg-gold-500 text-dark-900 font-bold rounded-full hover:bg-gold-400 transition-colors uppercase tracking-widest text-sm"
            >
              Got it
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SizeGuideModal;
