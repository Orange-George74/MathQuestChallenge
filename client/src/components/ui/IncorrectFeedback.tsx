import { motion } from 'framer-motion';

const IncorrectFeedback = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
      <motion.div
        initial={{ scale: 0.5, opacity: 0, rotate: -5 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.5, opacity: 0, rotate: 5 }}
        transition={{ duration: 0.3, type: 'spring', bounce: 0.4 }}
        className="bg-white/95 border-4 border-red-500 rounded-xl px-6 py-3 shadow-lg"
      >
        <h3 className="text-2xl font-bold text-red-500">Try again!</h3>
      </motion.div>
    </div>
  );
};

export default IncorrectFeedback;
