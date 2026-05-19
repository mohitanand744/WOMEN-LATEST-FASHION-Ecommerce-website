import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sophia Loren',
    role: 'Verified Buyer',
    quote: '"The quality of the evening gown I purchased is absolutely breathtaking. The fabric feels luxurious and the fit is perfect. I received so many compliments!"',
    rating: 5
  },
  {
    id: 2,
    name: 'Emma Watson',
    role: 'Fashion Blogger',
    quote: '"Velvet Lumina has become my go-to for statement pieces. Their attention to detail and commitment to modern luxury is evident in every single item."',
    rating: 5
  },
  {
    id: 3,
    name: 'Olivia Wilde',
    role: 'Loyal Customer',
    quote: '"I love the glassmorphic design of the website and the overall shopping experience. The checkout was seamless and my order arrived beautifully packaged."',
    rating: 4
  }
];

const Testimonials = () => {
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

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-4 mb-2">
            <div className="h-[1px] w-12 bg-gold-500"></div>
            <span className="text-gold-400 text-sm font-bold uppercase tracking-[0.4em] font-body">Voices</span>
            <div className="h-[1px] w-12 bg-gold-500"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">What They Say</h2>
          <div className="w-24 h-1 bg-gold-500 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: testimonial.id * 0.2 }}
              viewport={{ once: false }}
              className="glass-dark p-8 rounded-2xl border border-white/10 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={i < testimonial.rating ? 'text-gold-400 fill-gold-400' : 'text-gray-600'}
                    />
                  ))}
                </div>
                <p className="text-gray-300 text-lg font-body font-light italic leading-relaxed mb-6">
                  {testimonial.quote}
                </p>
              </div>
              <div>
                <h4 className="text-white font-serif text-lg">{testimonial.name}</h4>
                <span className="text-gray-500 text-sm font-body">{testimonial.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
