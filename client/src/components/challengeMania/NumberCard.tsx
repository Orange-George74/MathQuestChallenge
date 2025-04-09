import React from 'react';

interface NumberCardProps {
  id: number;
  value: number;
  isSelected: boolean;
  onClick: () => void;
}

const NumberCard: React.FC<NumberCardProps> = ({ id, value, isSelected, onClick }) => {
  return (
    <div
      className={`
        aspect-square flex items-center justify-center rounded-lg p-2
        text-2xl md:text-3xl font-bold shadow-md cursor-pointer transition-all
        ${isSelected 
          ? 'bg-blue-500 text-white scale-105 ring-2 ring-yellow-300' 
          : 'bg-white hover:bg-blue-100'}
      `}
      onClick={onClick}
    >
      {value}
    </div>
  );
};

export default NumberCard;