import { motion } from 'framer-motion';

const IncorrectFeedback = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
      {/* Red X mark animation */}
      <motion.div
        initial={{ scale: 2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.7, rotate: [0, 5, -5, 0] }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
        className="absolute"
      >
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <motion.path 
            d="M18 6L6 18" 
            stroke="#FF3B30" 
            strokeWidth="3" 
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          />
          <motion.path 
            d="M6 6L18 18" 
            stroke="#FF3B30" 
            strokeWidth="3" 
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          />
        </svg>
      </motion.div>
    </div>
  );
};

export default IncorrectFeedback;
