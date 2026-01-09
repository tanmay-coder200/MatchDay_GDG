import { useState, useEffect } from 'react';
import { getTimeRemaining, isPostExpired } from '../utils/time.js';

export const useCountdown = (gameTime) => {
  const [timeRemaining, setTimeRemaining] = useState(() =>
    getTimeRemaining(gameTime)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = getTimeRemaining(gameTime);
      setTimeRemaining(remaining);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameTime]);

  return {
    ...timeRemaining,
    isExpired: isPostExpired(gameTime),
  };
};
