import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const CorrectFeedback = () => {
  const [randomText, setRandomText] = useState<string>('Great job!');
  
  // Create an array of encouraging messages for kids when they get it right
  const messages = [
    'Great job!',
    'Excellent!',
    'Perfect!',
    'Amazing!',
    'You got it!',
    'Fantastic!',
    'Super smart!',
    'Math genius!'
  ];
  
  // Select a random message when the component renders
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * messages.length);
    setRandomText(messages[randomIndex]);
  }, []);
  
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
      
      {/* Encouraging message */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.5, opacity: 0, y: -20 }}
        transition={{ duration: 0.3, delay: 0.3, type: 'spring', bounce: 0.4 }}
        className="bg-white/95 border-4 border-green-500 rounded-xl px-8 py-4 shadow-lg mt-16"
      >
        <h3 className="text-2xl font-bold text-green-500">{randomText}</h3>
      </motion.div>
    </div>
  );
};

export default CorrectFeedback;