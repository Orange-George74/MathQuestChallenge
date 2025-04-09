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
        width: '100%',
        height: '100%',
        aspectRatio: '1/1',
        minWidth: '80px',
        minHeight: '80px'
      }}
    >
      {/* Problem display - adaptive font size based on problem length */}
      <div 
        className="font-bold text-white text-center px-1 drop-shadow-md"
        style={{
          fontSize: problem.length > 8 ? '1.75rem' : '2.25rem', // Smaller font for longer problems
          lineHeight: '1',
          fontWeight: 'bold',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          whiteSpace: 'nowrap' // Prevent line breaks
        }}
      >
        {problem}
      </div>
    </div>
  );
};

export default MathProblem;
