import { useState } from 'react';
import { cn } from '@/lib/utils';

interface GameSquareProps {
  color: string;
  value: number;
  onClick: () => void;
  isSelected?: boolean;
}

const GameSquare: React.FC<GameSquareProps> = ({ color, value, onClick, isSelected = false }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div
      className={cn(
        "relative aspect-square rounded-xl cursor-pointer shadow-md flex items-center justify-center transition-all duration-300 transform",
        color,
        isHovered ? "scale-105 shadow-lg brightness-110" : "",
        isSelected ? "ring-2 ring-white pulse" : ""
      )}
      style={{
        width: '120px', // Fixed width to match the mockup
        height: '120px', // Fixed height to match the mockup
        filter: isHovered ? "drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))" : "none",
        boxShadow: isSelected 
          ? "0 0 10px rgba(255, 255, 255, 0.6), inset 0 0 5px rgba(255, 255, 255, 0.2)" 
          : "0 3px 6px rgba(0, 0, 0, 0.15)"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      <div className="relative flex items-center justify-center w-full h-full">
        {/* Pulsing animation when selected */}
        {isSelected && (
          <div className="absolute inset-0 rounded-xl bg-white opacity-20 animate-ping" />
        )}
        
        {/* Number display */}
        <span className="text-white text-4xl font-bold drop-shadow-md">
          {value}
        </span>
      </div>
    </div>
  );
};

export default GameSquare;
