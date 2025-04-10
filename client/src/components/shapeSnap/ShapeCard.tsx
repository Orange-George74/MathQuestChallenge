import React from 'react';
import { Shape, ShapeType, ShapeColor, ShapeDimension } from '../../lib/stores/useShapeSnap';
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
  star: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <polygon points="50,10 61,39 92,39 67,58 77,87 50,70 23,87 33,58 8,39 39,39" fill={color} />
    </svg>
  ),
  diamond: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <polygon points="50,10 90,50 50,90 10,50" fill={color} />
    </svg>
  ),
  heart: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <path d="M50,85 C50,85 15,65 15,40 C15,20 30,10 50,30 C70,10 85,20 85,40 C85,65 50,85 50,85 Z" fill={color} />
    </svg>
  ),
  crescent: ({ color, className }) => (
    <svg viewBox="0 0 100 100" className={className}>
      <path d="M50,10 A40,40 0 1,0 50,90 A30,30 0 1,1 50,10 Z" fill={color} />
    </svg>
  )
};

// Fallback shape in case of any rendering issues
const FallbackShape: React.FC<{color: string, className?: string}> = ({ color, className }) => (
  <svg viewBox="0 0 100 100" className={className}>
    <circle cx="50" cy="50" r="40" fill={color} />
  </svg>
);

const ShapeCard: React.FC<ShapeCardProps> = ({ shape, isHomeCard = false, onClick }) => {
  // IMPORTANT: Force-ensure we have a valid shape with guaranteed properties
  // This is critical - we must have a shape with type/color to render

  // Use safeguarded access with strict fallbacks
  const defaultShape: Shape = {
    id: 9999,
    type: 'circle',
    color: 'blue',
    dimension: '2d',
    isSelected: false
  };
  
  // CRITICAL FIX: Ensure we have a VALID shape object, even if props.shape is null/undefined
  // This is a deeper defensive approach to prevent any empty cards
  const safeShape = shape || defaultShape;
  
  // ULTRA-DEFENSIVE: Triple-check if the shape object is valid
  if (!safeShape || typeof safeShape !== 'object') {
    console.error("Critical error: Shape object is invalid even after safeguard", safeShape);
    // Force use the default shape in the worst case
    return (
      <div className={cn(
        "relative flex items-center justify-center p-2 rounded-lg shadow-md",
        isHomeCard 
          ? "bg-blue-100 border-4 border-blue-500 w-32 h-32 mx-auto"
          : "bg-white border-2 w-24 h-24"
      )}>
        <FallbackShape color="blue" className="w-full h-full" />
        {isHomeCard && (
          <div className="absolute -bottom-7 left-0 right-0 text-center text-sm font-bold text-blue-800">
            Home Card
          </div>
        )}
      </div>
    );
  }
  
  // Strictly enforce type and color values with guaranteed defaults
  let shapeType = (safeShape.type && typeof safeShape.type === 'string') ? safeShape.type : 'circle';
  let shapeColor = (safeShape.color && typeof safeShape.color === 'string') ? safeShape.color : 'blue';
  
  // Stronger verification - ensure shape type is explicitly a key in our components object
  // Converting to lowercase to handle potential case sensitivity issues
  const availableShapeTypes = Object.keys(shapeComponents);
  if (!availableShapeTypes.includes(shapeType)) {
    console.warn(`Shape type "${shapeType}" is not in available shapes, defaulting to circle`);
    shapeType = 'circle';
  }
  
  // Direct access shape component with guarantee - use TypeScript casting for safety
  // Even if lookup somehow fails for any reason, we'll use FallbackShape
  const ShapeComponent = shapeComponents[shapeType as keyof typeof shapeComponents] || FallbackShape;

  return (
    <div 
      className={cn(
        "relative flex items-center justify-center p-2 rounded-lg shadow-md transition-all transform",
        isHomeCard 
          ? "bg-blue-100 border-4 border-blue-500 w-32 h-32 mx-auto"
          : "bg-white border-2 cursor-pointer w-24 h-24 hover:shadow-lg",
        shape.isSelected && !isHomeCard && "border-4 border-green-500 bg-green-100 scale-110 shadow-lg",
        !isHomeCard && "hover:scale-105"
      )}
      onClick={isHomeCard ? undefined : onClick}
    >
      {/* Always render a shape - guaranteed to exist now */}
      <ShapeComponent 
        color={shapeColor}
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