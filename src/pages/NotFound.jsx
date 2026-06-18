import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <AlertCircle size={64} className="text-red-500 mb-4" />
      <h1 className="text-4xl font-bold text-[#08060d] mb-2">404 - Page Not Found</h1>
      <p className="text-[#6b6375] mb-6 max-w-md">
        Oops! The page you are looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="px-6 py-3 bg-[#1B4332] text-white rounded-md font-medium hover:bg-[#2D6A4F] transition-colors">
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;