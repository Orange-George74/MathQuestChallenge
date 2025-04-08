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
        "relative aspect-square rounded-xl cursor-pointer shadow-lg flex items-center justify-center transition-all duration-300 transform",
        color,
        isHovered ? "scale-105 shadow-xl brightness-110" : "",
        isSelected ? "ring-4 ring-white pulse" : ""
      )}
      style={{
        filter: isHovered ? "drop-shadow(0 0 10px rgba(255, 255, 255, 0.5))" : "none",
        boxShadow: isSelected 
          ? "0 0 15px rgba(255, 255, 255, 0.8), inset 0 0 10px rgba(255, 255, 255, 0.3)" 
          : "0 6px 10px rgba(0, 0, 0, 0.2)"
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
        <span className="text-white text-4xl md:text-5xl font-bold drop-shadow-lg">
          {value}
        </span>
      </div>
    </div>
  );
};

export default GameSquare;
