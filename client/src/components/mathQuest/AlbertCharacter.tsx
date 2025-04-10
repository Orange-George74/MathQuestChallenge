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
              {/* Thinking expression - softer eyes looking up */}
              <path d="M8 11.5c.5-1 1.5-1 2.5 0" strokeWidth="1.2" />
              <path d="M13.5 11.5c.5-1 1.5-1 2.5 0" strokeWidth="1.2" />
              <line x1="9" y1="10" x2="15" y2="10" strokeWidth="0.75" />
              {/* Slightly puzzled but friendly mouth */}
              <path d="M10 16.5c1 0.25 3 0.25 4 0" strokeWidth="1.5" strokeLinecap="round" />
            </>
          )
        };
      case 'correct':
        return {
          bgColor: 'bg-green-100',
          faceColor: 'text-green-700',
          expression: (
            <>
              {/* Happy eyes - curved up more */}
              <path d="M7.5 12c.5-1.2 1.5-1.2 3 0" strokeWidth="1.2" />
              <path d="M13.5 12c.5-1.2 1.5-1.2 3 0" strokeWidth="1.2" />
              {/* Big smile */}
              <path d="M8 16c2 1.75 6 1.75 8 0" strokeWidth="1.5" strokeLinecap="round" />
            </>
          )
        };
      case 'incorrect':
        return {
          bgColor: 'bg-red-100',
          faceColor: 'text-red-700',
          expression: (
            <>
              {/* Sad but friendlier eyes */}
              <path d="M8 13c.75 .5 2.25 .5 3 0" strokeWidth="1.2" />
              <path d="M13 13c.75 .5 2.25 .5 3 0" strokeWidth="1.2" />
              {/* Slight frown but not too sad */}
              <path d="M8 17c1.5-.75 6.5-.75 8 0" strokeWidth="1.5" strokeLinecap="round" />
            </>
          )
        };
      default: // neutral
        return {
          bgColor: 'bg-blue-100',
          faceColor: 'text-blue-700',
          expression: (
            <>
              {/* Friendlier eyes - slightly curved */}
              <path d="M7.5 12c.5-.75 1.5-.75 3 0" strokeWidth="1.2" />
              <path d="M13.5 12c.5-.75 1.5-.75 3 0" strokeWidth="1.2" />
              {/* Wider, friendlier smile */}
              <path d="M8 16c2 1.25 6 1.25 8 0" strokeWidth="1.5" strokeLinecap="round" />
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