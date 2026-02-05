
import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => {
  const percentage = Math.round((current / total) * 100);
  
  return (
    <div className="w-full max-w-xl mx-auto mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-orange-600 bg-orange-200">
          Progresso
        </span>
        <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-orange-600">
          {percentage}%
        </span>
      </div>
      <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-orange-100 shadow-sm">
        <div 
          style={{ width: `${percentage}%` }}
          className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-orange-500 transition-all duration-500 ease-out"
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;
