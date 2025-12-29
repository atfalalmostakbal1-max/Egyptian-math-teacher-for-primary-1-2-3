
import React, { useState } from 'react';

interface Props {
  target: number;
  itemType: string;
}

export const CounterBoard: React.FC<Props> = ({ target, itemType }) => {
  const [count, setCount] = useState(0);

  const addCounter = () => {
    if (count < 10) setCount(prev => prev + 1);
  };

  const removeCounter = () => {
    if (count > 0) setCount(prev => prev - 1);
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-inner border-2 border-blue-100 w-full max-w-lg">
      <div className="flex flex-wrap gap-4 min-h-[160px] p-4 bg-gray-50 rounded-xl mb-6">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
            <span className="text-2xl">🍎</span>
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <button 
            onClick={removeCounter}
            className="w-12 h-12 bg-red-500 text-white rounded-full text-2xl font-bold hover:bg-red-600 active:scale-95 transition-all"
          >-</button>
          <button 
            onClick={addCounter}
            className="w-12 h-12 bg-green-500 text-white rounded-full text-2xl font-bold hover:bg-green-600 active:scale-95 transition-all"
          >+</button>
        </div>
        <div className="text-3xl font-black text-blue-600">
          {count}
        </div>
      </div>
    </div>
  );
};
