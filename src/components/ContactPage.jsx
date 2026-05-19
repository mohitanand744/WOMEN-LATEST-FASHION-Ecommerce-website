import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Check } from 'lucide-react';

const ContactPage = () => {
  const [showToast, setShowToast] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Show local custom toast
    setShowToast(true);

    // Hide toast after 3 seconds
    setTimeout(() => {
      setShowToast(false);
    }, 3000);

    // Clear form
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-dark p-8 md:p-16 rounded-[2rem] border border-white/10"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4 text-center">Get in Touch</h1>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12 font-body font-light">
          We would love to hear from you. Whether you have a question about our collections, need styling advice, or just want to share your feedback.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Contact Info */}
          <div className="md:col-span-4 flex flex-col gap-10">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-gold-500/10 flex items-center justify-center border border-gold-500/20 shadow-lg">
                <Mail className="text-gold-400" size={22} />
              </div>
              <div>
                <h4 className="text-white font-serif text-xl mb-1">Email Us</h4>
                <p className="text-gray-300 font-sans text-base font-medium">contact@velvetlumina.com</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-gold-500/10 flex items-center justify-center border border-gold-500/20 shadow-lg">
                <Phone className="text-gold-400" size={22} />
              </div>
              <div>
                <h4 className="text-white font-serif text-xl mb-1">Call Us</h4>
                <p className="text-gray-300 font-sans text-base font-medium">+1-844-827-9801</p>
              </div>
            </div>

            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-gold-500/10 flex items-center justify-center border border-gold-500/20 shadow-lg">
                <MapPin className="text-gold-400" size={22} />
              </div>
              <div>
                <h4 className="text-white font-serif text-xl mb-1">Visit Us</h4>
                <p className="text-gray-300 font-sans text-base font-medium">721 Fifth Avenue, New York, NY 10022, USA</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-8">
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-6" onSubmit={handleSubmit}>
              <div className="flex flex-col gap-2">
                <label className="text-gray-400 text-sm font-body uppercase tracking-wider">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors font-body"
                  placeholder="John"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-gray-400 text-sm font-body uppercase tracking-wider">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors font-body"
                  placeholder="Doe"
                />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label className="text-gray-400 text-sm font-body uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors font-body"
                  placeholder="john.doe@example.com"
                />
              </div>
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label className="text-gray-400 text-sm font-body uppercase tracking-wider">Message</label>
                <textarea
                  rows="5"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold-500 transition-colors font-body"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <div className="sm:col-span-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-gold-500 to-yellow-300 text-black py-4 font-serif text-lg tracking-wider font-bold transition-all rounded-xl shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
                >
                  Send Message
                </motion.button>
              </div>
            </form>
          </div>
        </div>
      </motion.div>

      {/* Custom Shared Toast Pattern */}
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
              <h4 className="text-white font-serif text-lg font-bold mb-1">Message Sent!</h4>
              <p className="text-gray-400 text-sm font-body">Thank you for reaching out. We'll get back to you shortly.</p>
            </div>

            {/* Ambient glow behind toast */}
            <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/20 to-transparent rounded-2xl blur-lg -z-10"></div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactPage;
