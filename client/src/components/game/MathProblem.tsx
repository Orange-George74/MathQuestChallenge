import React from 'react';

interface MathProblemProps {
  problem: string;
  round: number;
}

const MathProblem: React.FC<MathProblemProps> = ({ problem, round }) => {
  return (
    <div className="bg-blue-600 aspect-square rounded-xl shadow-lg flex flex-col items-center justify-center p-4 transform transition-all hover:shadow-xl">      
      <div className="text-3xl md:text-4xl font-bold text-white text-center">
        {problem}
      </div>
    </div>
  );
};

export default MathProblem;
