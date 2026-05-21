import { motion } from 'framer-motion';

const ShippingPage = () => {
  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-dark p-8 md:p-16 rounded-[2rem] border border-white/10"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-8">Shipping Policy</h1>
        <div className="text-gray-400 font-body space-y-6 leading-relaxed">
          <p className="text-lg">At Velvet Lumina, we strive to deliver your luxury pieces with the utmost care and efficiency.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">1. Processing Time</h2>
          <p>All orders are processed within 1-3 business days. Orders are not shipped or delivered on weekends or holidays. If we are experiencing a high volume of orders, shipments may be delayed by a few days.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">2. Shipping Rates & Delivery Estimates</h2>
          <p>Shipping charges for your order will be calculated and displayed at checkout. We offer standard and expedited shipping options. Standard shipping typically takes 5-7 business days, while expedited takes 2-3 business days.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">3. Shipment Confirmation & Order Tracking</h2>
          <p>You will receive a Shipment Confirmation email once your order has shipped containing your tracking number(s). The tracking number will be active within 24 hours.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">4. Customs, Duties and Taxes</h2>
          <p>Velvet Lumina is not responsible for any customs and taxes applied to your order. All fees imposed during or after shipping are the responsibility of the customer (tariffs, taxes, etc.).</p>
        </div>
      </motion.div>
    </div>
  );
};

export default ShippingPage;
