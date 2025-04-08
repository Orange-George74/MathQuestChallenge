import { motion } from 'framer-motion';

const IncorrectFeedback = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.5, opacity: 0, rotate: 10 }}
        transition={{ duration: 0.3, type: 'spring', bounce: 0.5 }}
        className="bg-yellow-100 border-4 border-yellow-500 rounded-xl p-4 shadow-lg transform rotate-3"
      >
        <h3 className="text-3xl font-bold text-red-600 font-comic">No, try again!</h3>
      </motion.div>
    </div>
  );
};

export default IncorrectFeedback;
