import React from 'react';

interface MathProblemProps {
  problem: string;
  round: number;
}

const MathProblem: React.FC<MathProblemProps> = ({ problem, round }) => {
  return (
    <div className="bg-blue-600 aspect-square rounded-xl shadow-lg flex flex-col items-center justify-center p-2 transform transition-all hover:shadow-xl">      
      <div className="absolute top-1 right-2 text-xs text-white bg-blue-800 px-2 py-1 rounded-full">
        {round}/10
      </div>
      <div className="text-2xl sm:text-3xl font-bold text-white text-center whitespace-nowrap">
        {problem}
      </div>
    </div>
  );
};

export default MathProblem;
