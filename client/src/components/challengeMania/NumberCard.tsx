import React from 'react';
import { useChallengeMania } from '@/lib/stores/useChallengeMania';

interface NumberCardProps {
  id: number;
  value: number;
  isSelected: boolean;
  onClick: () => void;
}

const NumberCard: React.FC<NumberCardProps> = ({ id, value, isSelected, onClick }) => {
  const { currentRound } = useChallengeMania();
  
  // Generate a consistent gradient color based on the current round
  // This ensures all cards in one problem have the same color
  const getGradient = () => {
    // Use the round number to determine color
    const colorIndex = (currentRound - 1) % 4;
    
    switch (colorIndex) {
      case 0: return 'from-blue-400 to-blue-600'; // Blue gradient
      case 1: return 'from-green-400 to-green-600'; // Green gradient
      case 2: return 'from-purple-400 to-purple-600'; // Purple gradient
      case 3: return 'from-orange-400 to-orange-600'; // Orange gradient
      default: return 'from-blue-400 to-blue-600';
    }
  };

  return (
    <div
      className={`
        aspect-square flex items-center justify-center rounded-lg p-2
        text-2xl md:text-3xl font-bold shadow-md cursor-pointer transition-all
        ${isSelected 
          ? 'bg-gradient-to-br from-yellow-400 to-amber-600 text-white scale-105 ring-2 ring-yellow-300 transform rotate-3' 
          : `bg-gradient-to-br ${getGradient()} text-white hover:shadow-lg hover:scale-105`}
      `}
      style={{
        boxShadow: isSelected ? '0 8px 15px rgba(0, 0, 0, 0.2)' : '0 4px 6px rgba(0, 0, 0, 0.1)'
      }}
      onClick={onClick}
    >
      {value}
    </div>
  );
};

export default NumberCard;