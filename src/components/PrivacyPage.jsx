import { motion } from 'framer-motion';

const PrivacyPage = () => {
  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-dark p-8 md:p-16 rounded-[2rem] border border-white/10"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-8">Privacy Policy</h1>
        <div className="text-gray-400 font-body space-y-6 leading-relaxed">
          <p className="text-lg">At Velvet Lumina, we are committed to protecting your privacy and ensuring that your personal information is handled in a safe and responsible manner.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">1. Information We Collect</h2>
          <p>We collect information from you when you register on our site, place an order, subscribe to our newsletter, or fill out a form. This may include your name, email address, mailing address, phone number, or credit card information.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">2. How We Use Your Information</h2>
          <p>Any of the information we collect from you may be used in one of the following ways: to personalize your experience, to improve our website, to improve customer service, and to process transactions.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">3. Information Protection</h2>
          <p>We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">4. Cookies</h2>
          <p>Yes, we use cookies (small files that a site or its service provider transfers to your computer's hard drive through your Web browser) to help us remember and process the items in your shopping cart and understand and save your preferences for future visits.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default PrivacyPage;
