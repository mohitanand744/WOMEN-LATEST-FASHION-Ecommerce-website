import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-dark p-8 md:p-16 rounded-[2rem] border border-white/10"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-8 text-center">About Us</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img src="/section1.webp" alt="Velvet Lumina History" className="w-full h-[400px] object-cover rounded-2xl border border-white/5 shadow-2xl" loading="lazy" />
          </div>
          <div className="text-gray-400 font-body space-y-6 leading-relaxed">
            <h2 className="text-3xl font-serif text-white mb-4">Our Heritage</h2>
            <p className="text-lg">Founded on the principles of timeless elegance and master craftsmanship, Velvet Lumina has been redefining luxury for the modern woman since our inception.</p>
            <p>We believe that fashion is more than just clothing; it is a form of self-expression, a way to tell your unique story to the world without saying a word. Our collections are designed to empower and inspire.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center flex-col-reverse md:flex-row-reverse">
          <div className="order-2 md:order-1 text-gray-400 font-body space-y-6 leading-relaxed">
            <h2 className="text-3xl font-serif text-white mb-4">Our Commitment</h2>
            <p>Every piece in our collection is a testament to our dedication to quality, detail, and sophisticated design. We source only the finest materials from around the globe, ensuring that each garment is as durable as it is beautiful.</p>
            <p>From the initial sketch to the final stitch, our master artisans pour their passion and expertise into creating pieces that will remain staples in your wardrobe for years to come.</p>
          </div>
          <div className="order-1 md:order-2">
            <img src="/section2.webp" alt="Velvet Lumina Craftsmanship" className="w-full h-[400px] object-cover rounded-2xl border border-white/5 shadow-2xl" loading="lazy" />
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default AboutPage;
