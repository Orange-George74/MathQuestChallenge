import React from 'react';

interface MathProblemProps {
  problem: string;
  round: number;
}

const MathProblem: React.FC<MathProblemProps> = ({ problem, round }) => {
  return (
    <div 
      className="bg-blue-600 rounded-xl shadow-md flex items-center justify-center relative overflow-hidden aspect-square"
      style={{
        width: '100%',
        height: '100%'
      }}
    >
      {/* Problem display - increased font size */}
      <div className="text-xl sm:text-2xl md:text-3xl font-bold text-white text-center px-1 drop-shadow-md">
        {problem}
      </div>
    </div>
  );
};

export default MathProblem;
