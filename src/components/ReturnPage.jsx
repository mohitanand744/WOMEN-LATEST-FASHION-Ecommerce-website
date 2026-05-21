import { motion } from 'framer-motion';

const ReturnPage = () => {
  return (
    <div className="pt-32 pb-20 container mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass-dark p-8 md:p-16 rounded-[2rem] border border-white/10"
      >
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-8">Return & Refund Policy</h1>
        <div className="text-gray-400 font-body space-y-6 leading-relaxed">
          <p className="text-lg">Thank you for shopping at Velvet Lumina. If you are not entirely satisfied with your purchase, we're here to help.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">1. Returns</h2>
          <p>You have 30 calendar days to return an item from the date you received it. To be eligible for a return, your item must be unused and in the same condition that you received it. Your item must be in the original packaging, and you need to have the receipt or proof of purchase.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">2. Refunds</h2>
          <p>Once we receive your item, we will inspect it and notify you that we have received your returned item. If your return is approved, we will initiate a refund to your credit card (or original method of payment). You will receive the credit within a certain amount of days, depending on your card issuer's policies.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">3. Shipping Returns</h2>
          <p>You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.</p>
          
          <h2 className="text-2xl font-serif text-white mt-8 mb-4">4. Non-returnable Items</h2>
          <p>Certain types of items cannot be returned, like custom products (such as special orders or personalized items) and personal care goods. Please get in touch if you have questions or concerns about your specific item.</p>
        </div>
      </motion.div>
    </div>
  );
};

export default ReturnPage;
