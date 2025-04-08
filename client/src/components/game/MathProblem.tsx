import React from 'react';

interface MathProblemProps {
  problem: string;
  round: number;
}

const MathProblem: React.FC<MathProblemProps> = ({ problem, round }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg flex flex-col items-center justify-center p-4 transform transition-all hover:shadow-xl">
      <div className="absolute top-2 left-2 bg-indigo-600 text-white text-sm font-bold px-2 py-1 rounded-full">
        Round {round} / 10
      </div>
      
      <h2 className="text-2xl text-gray-700 mb-2">What is</h2>
      <div className="text-3xl md:text-4xl font-bold text-purple-700 mb-2 text-center">
        {problem}
      </div>
      <h2 className="text-xl text-gray-700">?</h2>
    </div>
  );
};

export default MathProblem;
