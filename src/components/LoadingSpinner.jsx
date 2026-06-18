import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 w-full">
      <div className="w-12 h-12 border-4 border-[#E8F5E9] border-t-[#1B4332] rounded-full animate-spin"></div>
      <p className="text-[#6b6375] mt-4 font-medium animate-pulse">Loading friends data...</p>
    </div>
  );
};

export default LoadingSpinner;