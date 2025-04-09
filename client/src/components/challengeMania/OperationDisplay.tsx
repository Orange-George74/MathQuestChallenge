import React from 'react';
import { useChallengeMania, type Operation } from '@/lib/stores/useChallengeMania';

const OperationDisplay: React.FC = () => {
  const { currentOperation, targetResult } = useChallengeMania();
  
  // Function to determine operation styles
  const getOperationStyles = (operation: Operation) => {
    switch (operation) {
      case '+': 
        return {
          gradient: 'from-green-400 to-emerald-600',
          icon: '➕',
          shadow: '0 8px 20px rgba(5, 150, 105, 0.4)'
        };
      case '-': 
        return {
          gradient: 'from-red-400 to-rose-600',
          icon: '➖',
          shadow: '0 8px 20px rgba(225, 29, 72, 0.4)'
        };
      case '×': 
        return {
          gradient: 'from-purple-400 to-violet-600',
          icon: '✖️',
          shadow: '0 8px 20px rgba(124, 58, 237, 0.4)'
        };
      case '÷': 
        return {
          gradient: 'from-orange-400 to-amber-600',
          icon: '➗',
          shadow: '0 8px 20px rgba(234, 88, 12, 0.4)'
        };
      default: 
        return {
          gradient: 'from-blue-400 to-indigo-600',
          icon: '🔣',
          shadow: '0 8px 20px rgba(37, 99, 235, 0.4)'
        };
    }
  };
  
  const operationStyle = getOperationStyles(currentOperation);
  
  return (
    <div className="flex flex-col gap-4 items-center">
      {/* Operation box */}
      <div className="relative">
        <div 
          className={`w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br ${operationStyle.gradient} rounded-lg flex items-center justify-center transform rotate-3 transition-all`}
          style={{ boxShadow: operationStyle.shadow }}
        >
          <span className="text-4xl sm:text-5xl font-bold text-white">
            {currentOperation}
          </span>
        </div>
        <div className="absolute -top-2 -right-2 text-lg animate-bounce">
          {operationStyle.icon}
        </div>
      </div>
      
      {/* Target result box */}
      <div className="relative">
        <div 
          className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center transform -rotate-2 transition-all"
          style={{ boxShadow: '0 8px 20px rgba(37, 99, 235, 0.4)' }}
        >
          <span className="text-3xl sm:text-4xl font-bold text-white">
            {targetResult}
          </span>
        </div>
        <div className="absolute -top-2 -left-2 bg-yellow-400 text-xs text-yellow-900 font-bold px-2 py-1 rounded-full">
          TARGET
        </div>
      </div>
    </div>
  );
};

export default OperationDisplay;