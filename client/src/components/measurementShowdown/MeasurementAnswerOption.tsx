import React from 'react';
import { cn } from '@/lib/utils';

interface MeasurementAnswerOptionProps {
  value: number;
  unit: string;
  onClick: () => void;
  isSelected?: boolean;
  isCorrect?: boolean;
  className?: string;
}

const MeasurementAnswerOption: React.FC<MeasurementAnswerOptionProps> = ({
  value,
  unit,
  onClick,
  isSelected = false,
  isCorrect,
  className = ""
}) => {
  // Base styles for the answer option
  let baseClasses = "flex items-center justify-center w-full py-3 px-4 rounded-lg text-lg font-bold transition-all shadow-md cursor-pointer transform hover:scale-105";
  
  // Determine the styles based on selection and correctness state
  let buttonClasses = cn(
    baseClasses,
    isSelected && isCorrect === undefined
      ? "bg-blue-200 text-blue-800 border-2 border-blue-400" // Just selected, no feedback yet
      : isSelected && isCorrect === true
      ? "bg-green-200 text-green-800 border-2 border-green-500" // Selected and correct
      : isSelected && isCorrect === false
      ? "bg-red-200 text-red-800 border-2 border-red-500" // Selected and incorrect
      : "bg-white text-gray-800 hover:bg-gray-50", // Default state
    className // Add custom class if provided
  );

  return (
    <button 
      className={buttonClasses}
      onClick={onClick}
      disabled={isSelected && isCorrect === true}
    >
      {value.toLocaleString('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
      })} {unit}
    </button>
  );
};

export default MeasurementAnswerOption;