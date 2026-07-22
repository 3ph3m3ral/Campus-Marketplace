import React, { useState, useEffect } from 'react';

interface LiveCounterProps {
  targetCount: number;
}

export const LiveCounter: React.FC<LiveCounterProps> = ({ targetCount }) => {
  const [currentCount, setCurrentCount] = useState<number>(0);

  useEffect(() => {
    if (targetCount === 0) {
      setCurrentCount(0);
      return;
    }

    let count = 0;
    const incrementInterval = 120;
    
    const timer = setInterval(() => {
      count += 1;
      if (count >= targetCount) {
        setCurrentCount(targetCount);
        clearInterval(timer);
      } else {
        setCurrentCount(count);
      }
    }, incrementInterval);

    return () => clearInterval(timer);
  }, [targetCount]);

  return (
    <div className="inline-flex items-center space-x-3 px-3.5 py-2 bg-[#1E1E22] border-2 border-white">
      <div className="flex items-center space-x-2">
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E63946] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E63946]"></span>
        </span>
        <span className="meta text-white/80">
          Listings:
        </span>
      </div>

      <div className="font-mono text-sm font-bold text-[#E63946]">
        [{String(currentCount).padStart(2, '0')}]
      </div>
    </div>
  );
};

