import React from 'react';

interface NumberCardProps {
  id: number;
  value: number;
  isSelected: boolean;
  onClick: () => void;
}

const NumberCard: React.FC<NumberCardProps> = ({ id, value, isSelected, onClick }) => {
  // Generate a gradient color based on the card value
  const getGradient = (value: number) => {
    // Colors based on value ranges
    if (value <= 5) return 'from-blue-400 to-blue-600'; // Blue gradient for 1-5
    if (value <= 10) return 'from-green-400 to-green-600'; // Green gradient for 6-10
    if (value <= 15) return 'from-purple-400 to-purple-600'; // Purple gradient for 11-15
    return 'from-orange-400 to-orange-600'; // Orange gradient for 16-20
  };

  return (
    <div
      className={`
        aspect-square flex items-center justify-center rounded-lg p-2
        text-2xl md:text-3xl font-bold shadow-md cursor-pointer transition-all
        ${isSelected 
          ? 'bg-gradient-to-br from-yellow-400 to-amber-600 text-white scale-105 ring-2 ring-yellow-300 transform rotate-3' 
          : `bg-gradient-to-br ${getGradient(value)} text-white hover:shadow-lg hover:scale-105`}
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