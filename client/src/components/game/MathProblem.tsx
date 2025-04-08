import React from 'react';

interface MathProblemProps {
  problem: string;
  round: number;
}

const MathProblem: React.FC<MathProblemProps> = ({ problem, round }) => {
  return (
    <div 
      className="bg-blue-600 rounded-xl shadow-md flex items-center justify-center relative overflow-hidden"
      style={{
        width: '120px',
        height: '120px'
      }}
    >
      {/* Round number badge */}
      <div className="absolute top-2 left-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm">
        <span className="text-xs font-bold text-blue-600">{round}</span>
      </div>
      
      {/* Problem display */}
      <div className="text-2xl font-bold text-white text-center whitespace-nowrap drop-shadow-md">
        {problem}
      </div>
    </div>
  );
};

export default MathProblem;
