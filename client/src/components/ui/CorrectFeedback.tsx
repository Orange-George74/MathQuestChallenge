import { motion } from 'framer-motion';

const CorrectFeedback = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
      {/* Green checkmark animation */}
      <motion.div
        initial={{ scale: 2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.7, rotate: [0, -5, 5, 0] }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ duration: 0.5, type: 'spring', bounce: 0.3 }}
        className="absolute"
      >
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <motion.path 
            d="M5 13L9 17L19 7" 
            stroke="#34C759" 
            strokeWidth="3" 
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4 }}
          />
        </svg>
      </motion.div>
    </div>
  );
};

export default CorrectFeedback;