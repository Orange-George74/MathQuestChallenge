import React from 'react';

interface MathProblemProps {
  problem: string;
  round: number;
}

const MathProblem: React.FC<MathProblemProps> = ({ problem, round }) => {
  return (
    <div className="bg-blue-600 aspect-square rounded-xl shadow-lg flex flex-col items-center justify-center p-2 transform transition-all duration-300 hover:shadow-xl relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-blue-700 opacity-40">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500 to-transparent opacity-30"></div>
      </div>
      
      {/* Math symbols floating in background */}
      <div className="absolute top-2 left-3 text-blue-300 opacity-20 text-lg">+</div>
      <div className="absolute bottom-3 right-4 text-blue-300 opacity-20 text-lg">×</div>
      <div className="absolute top-3 right-3 text-blue-300 opacity-20 text-lg">÷</div>
      <div className="absolute bottom-2 left-4 text-blue-300 opacity-20 text-lg">−</div>
      
      {/* Problem display */}
      <div className="z-10 bg-blue-600 px-4 py-2 rounded-lg shadow-inner">
        <div className="text-3xl sm:text-4xl font-bold text-white text-center whitespace-nowrap drop-shadow-md">
          {problem}
        </div>
      </div>
    </div>
  );
};

export default MathProblem;
