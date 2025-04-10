import React from 'react';
import { cn } from '../../lib/utils';

interface AlbertCharacterProps {
  size?: 'sm' | 'md' | 'lg';
  state?: 'neutral' | 'thinking' | 'correct' | 'incorrect';
  className?: string;
}

const AlbertCharacter: React.FC<AlbertCharacterProps> = ({ 
  size = 'md', 
  state = 'neutral',
  className
}) => {
  // Size mapping
  const sizeMap = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  };
  
  // State-based colors and expressions
  const getStateStyles = () => {
    switch (state) {
      case 'thinking':
        return {
          bgColor: 'bg-blue-100',
          faceColor: 'text-blue-700',
          expression: (
            <>
              {/* Thinking expression - eyes looking up */}
              <circle cx="9" cy="12" r="1.5" />
              <circle cx="15" cy="12" r="1.5" />
              <line x1="9" y1="10" x2="15" y2="10" strokeWidth="0.75" />
              {/* Neutral mouth */}
              <line x1="10" y1="16" x2="14" y2="16" strokeWidth="1.5" strokeLinecap="round" />
            </>
          )
        };
      case 'correct':
        return {
          bgColor: 'bg-green-100',
          faceColor: 'text-green-700',
          expression: (
            <>
              {/* Happy eyes */}
              <path d="M7.5 12c.5-1 1.5-1 3 0" />
              <path d="M13.5 12c.5-1 1.5-1 3 0" />
              {/* Smile */}
              <path d="M8 16c1.5 1.5 6.5 1.5 8 0" strokeWidth="1.5" />
            </>
          )
        };
      case 'incorrect':
        return {
          bgColor: 'bg-red-100',
          faceColor: 'text-red-700',
          expression: (
            <>
              {/* Sad eyes */}
              <circle cx="9" cy="12" r="1.5" />
              <circle cx="15" cy="12" r="1.5" />
              {/* Frown */}
              <path d="M8 17c1.5-1 6.5-1 8 0" strokeWidth="1.5" />
            </>
          )
        };
      default: // neutral
        return {
          bgColor: 'bg-blue-100',
          faceColor: 'text-blue-700',
          expression: (
            <>
              {/* Normal eyes */}
              <circle cx="9" cy="12" r="1.5" />
              <circle cx="15" cy="12" r="1.5" />
              {/* Slight smile */}
              <path d="M9 16c1.5 1 4.5 1 6 0" strokeWidth="1.5" />
            </>
          )
        };
    }
  };
  
  const { bgColor, faceColor, expression } = getStateStyles();
  
  return (
    <div className={cn(
      'rounded-full flex items-center justify-center',
      bgColor,
      sizeMap[size],
      className
    )}>
      <svg 
        viewBox="0 0 24 24" 
        width="100%" 
        height="100%" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={faceColor}
      >
        {/* Face outline */}
        <circle cx="12" cy="12" r="10" strokeWidth="0.5" />
        
        {/* Curly hair */}
        <path d="M3 9c0-2 1-4 3-4s3 2 4 2 3-2 4-2 3 3 3 3" />
        <path d="M2 10c0-1 0.5-2 1.5-2.5" />
        <path d="M22 10c0-1 -0.5-2 -1.5-2.5" />
        <path d="M4 7c0.5-1 1.5-2 2.5-2.25" />
        <path d="M20 7c-0.5-1 -1.5-2 -2.5-2.25" />
        
        {/* Glasses */}
        <circle cx="9" cy="12" r="2.5" strokeWidth="0.75" />
        <circle cx="15" cy="12" r="2.5" strokeWidth="0.75" />
        <line x1="11.5" y1="12" x2="12.5" y2="12" strokeWidth="0.75" />
        <line x1="6.5" y1="12" x2="7" y2="12" strokeWidth="0.75" />
        <line x1="17" y1="12" x2="17.5" y2="12" strokeWidth="0.75" />
        
        {/* Expression - dynamically inserted based on state */}
        {expression}
      </svg>
      
      {state === 'thinking' && (
        <div className="absolute -top-2 -right-2 animate-bounce">
          <div className="bg-white rounded-full p-1 shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-500">
              <circle cx="12" cy="12" r="1" />
              <circle cx="8" cy="12" r="1" />
              <circle cx="16" cy="12" r="1" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlbertCharacter;