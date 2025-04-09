import React, { useState, useEffect } from 'react';
import { useChallengeMania } from '@/lib/stores/useChallengeMania';

const Timer: React.FC = () => {
  const { gamePhase, gameStartTime, roundStartTime } = useChallengeMania();
  const [elapsedTime, setElapsedTime] = useState(0);
  
  useEffect(() => {
    if (gamePhase !== 'playing' || !gameStartTime) {
      return;
    }
    
    // Update timer every 100ms
    const timer = setInterval(() => {
      const now = Date.now();
      const elapsed = Math.floor((now - gameStartTime) / 1000);
      setElapsedTime(elapsed);
    }, 100);
    
    return () => clearInterval(timer);
  }, [gamePhase, gameStartTime]);
  
  // Format time as MM:SS
  const formatTime = (timeInSeconds: number): string => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  // Determine color based on time
  const getTimerColor = (): string => {
    if (elapsedTime < 30) return 'text-green-600';
    if (elapsedTime < 40) return 'text-yellow-600';
    if (elapsedTime < 50) return 'text-orange-600';
    return 'text-red-600';
  };
  
  return (
    <div className="text-center mb-4">
      <div className="font-bold text-lg text-gray-700 mb-1">Time Elapsed</div>
      <div className={`text-3xl sm:text-4xl font-bold ${getTimerColor()}`}>
        {formatTime(elapsedTime)}
      </div>
    </div>
  );
};

export default Timer;