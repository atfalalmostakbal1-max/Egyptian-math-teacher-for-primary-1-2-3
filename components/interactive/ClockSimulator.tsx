
import React, { useState } from 'react';

export const ClockSimulator: React.FC = () => {
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(0);

  const rotateHour = (hour * 30) + (minute / 2);
  const rotateMinute = minute * 6;

  return (
    <div className="flex flex-col items-center gap-8 bg-white p-10 rounded-[3rem] shadow-xl border-4 border-yellow-100">
      <div className="relative w-64 h-64 border-8 border-blue-600 rounded-full bg-white shadow-lg">
        {/* Hour markers */}
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="absolute w-full h-full text-center" style={{ transform: `rotate(${(i + 1) * 30}deg)` }}>
            <span className="inline-block mt-2 font-bold text-xl" style={{ transform: `rotate(-${(i + 1) * 30}deg)` }}>
              {i + 1}
            </span>
          </div>
        ))}
        
        {/* Minute Hand */}
        <div 
          className="absolute left-1/2 bottom-1/2 w-1.5 h-24 bg-blue-400 origin-bottom rounded-full"
          style={{ transform: `translateX(-50%) rotate(${rotateMinute}deg)` }}
        ></div>
        
        {/* Hour Hand */}
        <div 
          className="absolute left-1/2 bottom-1/2 w-2 h-16 bg-blue-900 origin-bottom rounded-full"
          style={{ transform: `translateX(-50%) rotate(${rotateHour}deg)` }}
        ></div>

        {/* Center pivot */}
        <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-red-500 rounded-full -translate-x-1/2 -translate-y-1/2 z-10 border-2 border-white"></div>
      </div>

      <div className="flex gap-4 items-center">
        <input 
          type="range" min="1" max="12" value={hour} 
          onChange={(e) => setHour(parseInt(e.target.value))}
          className="accent-blue-600"
        />
        <input 
          type="range" min="0" max="59" value={minute} 
          onChange={(e) => setMinute(parseInt(e.target.value))}
          className="accent-blue-400"
        />
      </div>

      <div className="text-4xl font-mono bg-blue-900 text-white px-6 py-2 rounded-xl shadow-inner">
        {hour.toString().padStart(2, '0')}:{minute.toString().padStart(2, '0')}
      </div>
    </div>
  );
};
