import React from 'react';

interface MathProblemProps {
  problem: string;
  round: number;
}

const MathProblem: React.FC<MathProblemProps> = ({ problem, round }) => {
  return (
    <div className="bg-blue-600 aspect-square rounded-xl shadow-md flex flex-col items-center justify-center p-3 relative overflow-hidden">
      {/* Round number badge */}
      <div className="absolute top-2 left-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">
        <span className="text-sm font-bold text-blue-600">{round}</span>
      </div>
      
      {/* Math symbols floating in background */}
      <div className="absolute top-2 left-12 text-blue-300 opacity-20 text-lg">+</div>
      <div className="absolute bottom-3 right-4 text-blue-300 opacity-20 text-lg">×</div>
      <div className="absolute top-3 right-3 text-blue-300 opacity-20 text-lg">÷</div>
      <div className="absolute bottom-2 left-4 text-blue-300 opacity-20 text-lg">−</div>
      
      {/* Problem display */}
      <div className="z-10 bg-blue-600 px-3 py-2 rounded-lg">
        <div className="text-2xl sm:text-3xl font-bold text-white text-center whitespace-nowrap drop-shadow-md">
          {problem}
        </div>
      </div>
      
      {/* Equal sign */}
      <div className="mt-2 text-lg text-white/90 font-semibold">= ?</div>
    </div>
  );
};

export default MathProblem;
