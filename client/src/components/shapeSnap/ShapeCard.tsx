import React from 'react';
import { Shape } from '../../lib/stores/useShapeSnap';
import { cn } from '../../lib/utils';

interface ShapeCardProps {
  shape: Shape;
  isHomeCard?: boolean;
  onClick?: () => void;
}

// SVG shapes mapped by type
const shapeComponents: Record<string, React.FC<{color: string, className?: string}>> = {
  triangle: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <polygon points="50,10 90,90 10,90" fill={color} />
    </svg>
  ),
  square: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <rect x="10" y="10" width="80" height="80" fill={color} />
    </svg>
  ),
  circle: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="40" fill={color} />
    </svg>
  ),
  rectangle: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <rect x="10" y="25" width="80" height="50" fill={color} />
    </svg>
  ),
  oval: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <ellipse cx="50" cy="50" rx="40" ry="25" fill={color} />
    </svg>
  ),
  hexagon: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill={color} />
    </svg>
  ),
  // 3D shapes with pseudo-3D effect
  cube: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <polygon points="30,30 70,30 70,70 30,70" fill={color} />
      <polygon points="30,30 50,10 90,10 70,30" fill={color} opacity="0.8" />
      <polygon points="70,30 90,10 90,50 70,70" fill={color} opacity="0.6" />
    </svg>
  ),
  sphere: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <circle cx="50" cy="50" r="40" fill={color} />
      <ellipse cx="35" cy="35" rx="15" ry="10" fill="white" opacity="0.3" />
    </svg>
  ),
  pyramid: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <polygon points="50,10 10,80 90,80" fill={color} />
      <polygon points="50,10 90,80 50,80" fill={color} opacity="0.7" />
    </svg>
  ),
  cone: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <ellipse cx="50" cy="80" rx="40" ry="10" fill={color} opacity="0.8" />
      <polygon points="50,10 90,80 10,80" fill={color} />
    </svg>
  )
};

const ShapeCard: React.FC<ShapeCardProps> = ({ shape, isHomeCard = false, onClick }) => {
  const ShapeComponent = shapeComponents[shape.type];

  return (
    <div 
      className={cn(
        "relative flex items-center justify-center p-2 rounded-lg shadow-md transition-all transform",
        isHomeCard 
          ? "bg-blue-100 border-4 border-blue-500 w-32 h-32 mx-auto"
          : "bg-white border-2 cursor-pointer w-24 h-24 hover:shadow-lg",
        shape.isSelected && !isHomeCard && "border-4 border-green-500 scale-105",
        !isHomeCard && "hover:scale-105"
      )}
      onClick={isHomeCard ? undefined : onClick}
    >
      <ShapeComponent 
        color={shape.color} 
        className="w-full h-full" 
      />
      
      {isHomeCard && (
        <div className="absolute -bottom-7 left-0 right-0 text-center text-sm font-bold text-blue-800">
          Home Card
        </div>
      )}
    </div>
  );
};

export default ShapeCard;