import React from 'react';
import { cn } from '@/lib/utils';

interface MeasurementAnswerOptionProps {
  value: number;
  unit: string;
  onClick: () => void;
  isSelected?: boolean;
  isCorrect?: boolean;
}

const MeasurementAnswerOption: React.FC<MeasurementAnswerOptionProps> = ({
  value,
  unit,
  onClick,
  isSelected = false,
  isCorrect = false
}) => {
  // Animation classes for correct/incorrect feedback
  const animationClass = isSelected
    ? isCorrect
      ? 'animate-bounce-once scale-105'
      : 'animate-shake'
    : '';

  return (
    <button
      onClick={onClick}
      className={cn(
        "p-4 rounded-lg shadow-md font-bold text-xl transition-all",
        "transform hover:scale-105 active:scale-95",
        isSelected
          ? isCorrect
            ? "bg-green-500 text-white"
            : "bg-red-500 text-white"
          : "bg-purple-500 text-white hover:bg-purple-600",
        animationClass
      )}
    >
      {value} {unit}
    </button>
  );
};

export default MeasurementAnswerOption;