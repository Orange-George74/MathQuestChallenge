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
      {/* Problem display - fixed font size */}
      <div 
        className="font-bold text-white text-center px-1 drop-shadow-md"
        style={{
          fontSize: '2rem',
          lineHeight: '1.2',
          fontWeight: 'bold',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {problem}
      </div>
    </div>
  );
};

export default MathProblem;
