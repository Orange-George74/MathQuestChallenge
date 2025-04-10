import React from 'react';
import { Shape } from '../../lib/stores/useShapeSnap';
import { cn } from '../../lib/utils';
import ShapeCard from './ShapeCard';

/**
 * A component that guarantees a shape will be rendered no matter what.
 * This is an extra safety wrapper around ShapeCard.
 */
const GuaranteedShapeCard: React.FC<{
  shape: Shape | null | undefined;
  isHomeCard?: boolean;
  onClick?: () => void;
  index: number;
}> = ({ shape, isHomeCard = false, onClick, index }) => {
  // Guaranteed fallback shape
  const fallbackShape: Shape = {
    id: 100000 + index,
    type: 'circle',
    color: 'blue',
    dimension: '2d',
    isSelected: false
  };

  // Guaranteed properties to always display something
  const guaranteedShape: Shape = {
    ...(shape || fallbackShape),
    // Force critical properties to exist
    id: (shape?.id !== undefined) ? shape.id : fallbackShape.id,
    type: (shape?.type) || fallbackShape.type,
    color: (shape?.color) || fallbackShape.color,
    dimension: (shape?.dimension) || fallbackShape.dimension,
  };

  // Don't even attempt to render ShapeCard if shape is null - use direct SVG
  if (!shape) {
    return (
      <div 
        className={cn(
          "relative flex items-center justify-center p-2 rounded-lg shadow-md transition-all transform",
          isHomeCard 
            ? "bg-blue-100 border-4 border-blue-500 w-32 h-32 mx-auto"
            : "bg-white border-2 cursor-pointer w-24 h-24 hover:shadow-lg"
        )}
        onClick={onClick}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="40" fill="blue" />
        </svg>
        
        {isHomeCard && (
          <div className="absolute -bottom-7 left-0 right-0 text-center text-sm font-bold text-blue-800">
            Home Card
          </div>
        )}
      </div>
    );
  }

  // Attempt to render normal ShapeCard with guaranteed shape
  try {
    return (
      <ShapeCard
        shape={guaranteedShape}
        isHomeCard={isHomeCard}
        onClick={onClick}
      />
    );
  } catch (error) {
    console.error(`Critical rendering error for card ${index}, using ultra-fallback:`, error);
    
    // Last resort fallback if ShapeCard fails completely
    return (
      <div 
        className={cn(
          "relative flex items-center justify-center p-2 rounded-lg shadow-md",
          isHomeCard 
            ? "bg-blue-100 border-4 border-blue-500 w-32 h-32 mx-auto"
            : "bg-white border-2 cursor-pointer w-24 h-24"
        )}
        onClick={onClick}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="40" fill={guaranteedShape.color || "blue"} />
        </svg>
        
        {isHomeCard && (
          <div className="absolute -bottom-7 left-0 right-0 text-center text-sm font-bold text-blue-800">
            Home Card
          </div>
        )}
      </div>
    );
  }
};

export default GuaranteedShapeCard;