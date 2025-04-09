import React from 'react';
import { useChallengeMania, type Operation } from '@/lib/stores/useChallengeMania';

const OperationDisplay: React.FC = () => {
  const { currentOperation, targetResult } = useChallengeMania();
  
  // Function to determine operation symbol color
  const getOperationColor = (operation: Operation): string => {
    switch (operation) {
      case '+': return 'text-green-600';
      case '-': return 'text-red-500';
      case '×': return 'text-purple-600';
      case '÷': return 'text-orange-500';
      default: return 'text-blue-600';
    }
  };
  
  return (
    <div className="flex flex-col gap-3 sm:gap-4 items-center">
      {/* Operation box */}
      <div 
        className="w-24 h-24 sm:w-28 sm:h-28 bg-blue-600 rounded-lg flex items-center justify-center"
        style={{ boxShadow: '0 4px 0 rgba(37, 99, 235, 0.5)' }}
      >
        <span className={`text-5xl sm:text-6xl font-bold text-white ${getOperationColor(currentOperation)}`}>
          {currentOperation}
        </span>
      </div>
      
      {/* Target result box */}
      <div 
        className="w-24 h-24 sm:w-28 sm:h-28 bg-green-600 rounded-lg flex items-center justify-center"
        style={{ boxShadow: '0 4px 0 rgba(22, 163, 74, 0.5)' }}
      >
        <span className="text-4xl sm:text-5xl font-bold text-white">
          {targetResult}
        </span>
      </div>
    </div>
  );
};

export default OperationDisplay;