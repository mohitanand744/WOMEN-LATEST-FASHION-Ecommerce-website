import { motion } from 'framer-motion';

const CookiePage = () => {
  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-dark p-8 md:p-16 rounded-[2rem] border border-white/10"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-8">Cookie Policy</h1>
        <div className="text-gray-400 font-body space-y-6 leading-relaxed">
          <p className="text-lg">This Cookie Policy explains how Velvet Lumina uses cookies and similar technologies to recognize you when you visit our website.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">1. What are Cookies?</h2>
          <p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">2. Why We Use Cookies</h2>
          <p>We use first-party and third-party cookies for several reasons. Some cookies are required for technical reasons in order for our website to operate, and we refer to these as "essential" or "strictly necessary" cookies. Other cookies also enable us to track and target the interests of our users to enhance the experience on our online properties.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">3. Types of Cookies We Use</h2>
          <p><strong>Essential Website Cookies:</strong> These cookies are strictly necessary to provide you with services available through our website and to use some of its features, such as access to secure areas.</p>
          <p><strong>Performance and Functionality Cookies:</strong> These cookies are used to enhance the performance and functionality of our website but are non-essential to their use.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">4. How Can I Control Cookies?</h2>
          <p>You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to refuse cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default CookiePage;
