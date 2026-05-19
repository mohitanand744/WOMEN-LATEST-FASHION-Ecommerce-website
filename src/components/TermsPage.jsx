import { motion } from 'framer-motion';

const TermsPage = () => {
  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-dark p-8 md:p-16 rounded-[2rem] border border-white/10"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-8">Terms & Conditions</h1>
        <div className="text-gray-400 font-body space-y-6 leading-relaxed">
          <p className="text-lg">Welcome to Velvet Lumina. By accessing and using this website, you agree to comply with and be bound by the following terms and conditions of use, which together with our privacy policy govern Velvet Lumina's relationship with you in relation to this website.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">1. Intellectual Property</h2>
          <p>All content included on this site, such as text, graphics, logos, button icons, images, audio clips, digital downloads, data compilations, and software, is the property of Velvet Lumina or its content suppliers and protected by international copyright laws.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">2. User Account</h2>
          <p>If you use this site, you are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer, and you agree to accept responsibility for all activities that occur under your account or password.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">3. Limitations of Liability</h2>
          <p>Velvet Lumina will not be liable for any damages of any kind arising from the use of this site, including, but not limited to direct, indirect, incidental, punitive, and consequential damages.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">4. Governing Law</h2>
          <p>These terms and conditions are governed by and construed in accordance with the laws of the jurisdiction in which Velvet Lumina operates, and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default TermsPage;
