import React from 'react';
import { MeasurementProblem } from '@/lib/stores/useMeasurementShowdown';

interface MeasurementProblemDisplayProps {
  problem: MeasurementProblem;
}

const MeasurementProblemDisplay: React.FC<MeasurementProblemDisplayProps> = ({ problem }) => {
  const { fromValue, fromUnit, toUnit, type } = problem;
  
  // Get the type in capitalized form for display
  const categoryDisplay = type.charAt(0).toUpperCase() + type.slice(1);

  return (
    <div className="bg-blue-600 text-white p-4 rounded-lg shadow-md text-center">
      <div className="mb-2 text-sm font-medium bg-blue-800 rounded-md py-1 px-2 inline-block">
        {categoryDisplay} Conversion
      </div>
      
      <div className="text-xl font-bold mb-3">
        Convert {fromValue} {fromUnit} to {toUnit}
      </div>
      
      <div className="text-blue-100 text-sm">
        Select the correct conversion value
      </div>
    </div>
  );
};

export default MeasurementProblemDisplay;