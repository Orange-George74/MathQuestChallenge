import { useState } from 'react';
import { cn } from '@/lib/utils';

interface GameSquareProps {
  color: string;
  value: number;
  onClick: () => void;
  isSelected?: boolean;
  isCorrect?: boolean; // Add to differentiate between correct/incorrect animations
}

const GameSquare: React.FC<GameSquareProps> = ({ color, value, onClick, isSelected = false, isCorrect }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Safety check for values
  const displayValue = typeof value === 'number' && !isNaN(value) ? value : 0;
  const safeColor = color || 'bg-gray-500'; // Fallback color if none provided
  
  return (
    <div
      className={cn(
        "relative aspect-square rounded-xl cursor-pointer shadow-md flex items-center justify-center transition-all duration-300 transform",
        safeColor,
        isHovered ? "scale-105 shadow-lg brightness-110" : "",
        isSelected ? (isCorrect ? "ring-2 ring-green-300" : "ring-2 ring-red-500") : ""
      )}
      style={{
        // Absolutely fixed dimensions to prevent any resizing between rounds
        width: '100%',
        height: '100%',
        aspectRatio: '1/1',
        minWidth: '80px',
        minHeight: '80px',
        filter: isHovered ? "drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))" : "none",
        boxShadow: isSelected 
          ? (isCorrect 
              ? "0 0 15px rgba(72, 255, 72, 0.7), inset 0 0 10px rgba(72, 255, 72, 0.4)" 
              : "0 0 15px rgba(255, 72, 72, 0.7), inset 0 0 10px rgba(255, 72, 72, 0.4)")
          : "0 3px 6px rgba(0, 0, 0, 0.15)"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        try {
          // Only call onClick if it's a function
          if (typeof onClick === 'function') {
            onClick();
          }
        } catch (error) {
          console.error("Error in GameSquare onClick:", error);
        }
      }}
    >
      <div className="relative flex items-center justify-center w-full h-full">
        {/* Different animation based on correct/incorrect */}
        {isSelected && (
          isCorrect ? (
            // Green pulse animation for correct answers
            <div className="absolute inset-0 rounded-xl bg-green-400 opacity-20 animate-ping" />
          ) : (
            // Red shake animation for incorrect answers
            <div className="absolute inset-0 rounded-xl bg-red-500 opacity-30 animate-pulse" />
          )
        )}
        
        {/* Number display - absolutely fixed font size to prevent any resizing */}
        <span 
          className="text-white font-bold drop-shadow-md"
          style={{ 
            fontSize: '2rem',
            lineHeight: '1.2',
            fontWeight: 'bold'
          }}
        >
          {displayValue}
        </span>
      </div>
    </div>
  );
};

export default GameSquare;
