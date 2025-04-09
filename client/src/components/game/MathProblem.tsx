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
        width: '100%', // Make it responsive
        maxWidth: '132px', // 10% larger than the original 120px
      }}
    >
      {/* Problem display */}
      <div className="text-xl sm:text-2xl font-bold text-white text-center whitespace-nowrap drop-shadow-md px-2">
        {problem}
      </div>
    </div>
  );
};

export default MathProblem;
