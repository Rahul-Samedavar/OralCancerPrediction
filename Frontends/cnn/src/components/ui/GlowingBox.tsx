import React, { ReactNode } from 'react';

interface GlowingBoxProps {
  children: ReactNode;
  color?: string;
  className?: string;
}

const GlowingBox: React.FC<GlowingBoxProps> = ({ 
  children, 
  color = 'from-blue-500 to-purple-500', 
  className = '' 
}) => {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r opacity-50 blur-md ${color} rounded-lg -z-10" />
      <div className="relative bg-gray-800 border border-gray-700 rounded-lg p-4 z-10">
        {children}
      </div>
    </div>
  );
};

export default GlowingBox;