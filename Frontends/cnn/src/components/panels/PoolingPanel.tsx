import React, { useState, useEffect } from 'react';
import PanelContainer from '../ui/PanelContainer';
import GlowingBox from '../ui/GlowingBox';
import { ArrowDown, ArrowRight } from 'lucide-react';

const PoolingPanel: React.FC = () => {
  // Input feature map after ReLU
  const featureMap = [
    [0.5, 0.8, 0.2, 0.9, 0.3, 0.7],
    [0.4, 0.0, 0.5, 0.1, 0.6, 0.0],
    [0.7, 0.3, 0.2, 0.0, 0.4, 0.1],
    [0.0, 0.6, 0.8, 0.2, 0.0, 0.5],
    [0.9, 0.4, 0.3, 0.0, 0.2, 0.8],
    [0.1, 0.0, 0.3, 0.7, 0.0, 0.4]
  ];
  
  // After max pooling with 2x2 window and stride 2
  const pooledMap = [
    [0.8, 0.9, 0.7],
    [0.7, 0.8, 0.5],
    [0.9, 0.7, 0.8]
  ];
  
  const [currentWindow, setCurrentWindow] = useState({ x: 0, y: 0 });
  const [isAnimating, setIsAnimating] = useState(true);
  const [highlightedPool, setHighlightedPool] = useState({ x: 0, y: 0 });
  
  // Animation for sliding window
  useEffect(() => {
    if (!isAnimating) return;
    
    const interval = setInterval(() => {
      setCurrentWindow(prev => {
        const newX = prev.x + 2 > 4 ? 0 : prev.x + 2;
        const newY = newX === 0 ? (prev.y + 2 > 4 ? 0 : prev.y + 2) : prev.y;
        setHighlightedPool({ 
          x: Math.floor(newX / 2), 
          y: Math.floor(newY / 2) 
        });
        return { x: newX, y: newY };
      });
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isAnimating]);

  // Find max value in the current window
  const getMaxInWindow = () => {
    const values = [
      featureMap[currentWindow.y][currentWindow.x],
      featureMap[currentWindow.y][currentWindow.x + 1],
      featureMap[currentWindow.y + 1][currentWindow.x],
      featureMap[currentWindow.y + 1][currentWindow.x + 1]
    ];
    return Math.max(...values);
  };

  return (
    <PanelContainer
      title="Pooling Layer"
      description="Pooling reduces the spatial dimensions of the feature maps, preserving the most important information while reducing computation and preventing overfitting."
      panelNumber={4}
    >
      <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
        <div className="flex-1 flex flex-col items-center">
          <h3 className="text-xl font-semibold text-gray-100 mb-4">Max Pooling (2×2 Window)</h3>
          
          <div className="relative">
            {/* Input feature map */}
            <div className="grid grid-cols-6 gap-[1px] w-full max-w-[300px]">
              {featureMap.flat().map((value, index) => {
                const x = index % 6;
                const y = Math.floor(index / 6);
                
                // Determine if cell is within the current window
                const isInWindow = x >= currentWindow.x && x < currentWindow.x + 2 && 
                                  y >= currentWindow.y && y < currentWindow.y + 2;
                
                // Determine if cell is the max value in the window
                const isMax = isInWindow && value === getMaxInWindow();
                
                return (
                  <div 
                    key={index} 
                    className={`
                      aspect-square flex items-center justify-center text-xs font-mono
                      ${isInWindow 
                        ? isMax 
                          ? 'bg-teal-600/50 border border-teal-400 text-white' 
                          : 'bg-purple-600/30 border border-purple-400'
                        : 'bg-gray-800 border border-gray-700 text-gray-400'}
                    `}
                  >
                    {value.toFixed(1)}
                  </div>
                );
              })}
            </div>
            
            {/* Animated window */}
            <div 
              className="absolute border-2 border-cyan-400 rounded-md shadow-lg shadow-cyan-500/50 transition-all duration-300 pointer-events-none"
              style={{ 
                top: `${currentWindow.y * 16.67}%`, 
                left: `${currentWindow.x * 16.67}%`,
                width: '33.33%',
                height: '33.33%'
              }}
            ></div>
          </div>
          
          <button 
            className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md text-sm"
            onClick={() => setIsAnimating(!isAnimating)}
          >
            {isAnimating ? 'Pause Animation' : 'Resume Animation'}
          </button>
        </div>
        
        <div className="flex flex-col items-center justify-center">
          <ArrowRight size={40} className="hidden lg:block text-blue-500" />
          <ArrowDown size={40} className="block lg:hidden text-blue-500" />
          <div className="mt-4 bg-gray-900 rounded-lg p-3 border border-gray-700">
            <h4 className="text-sm font-semibold text-blue-300 mb-1">Max Pooling</h4>
            <p className="text-xs text-gray-300">
              For each 2×2 window, keep<br />only the maximum value
            </p>
          </div>
        </div>
        
        <div className="flex-1 flex flex-col items-center">
          <h3 className="text-xl font-semibold text-gray-100 mb-4">Pooled Feature Map</h3>
          
          <GlowingBox color="from-teal-500 to-blue-500" className="w-full max-w-[200px]">
            <div className="grid grid-cols-3 gap-[1px]">
              {pooledMap.flat().map((value, index) => {
                const x = index % 3;
                const y = Math.floor(index / 3);
                const isHighlighted = x === highlightedPool.x && y === highlightedPool.y;
                
                return (
                  <div 
                    key={index} 
                    className={`
                      aspect-square flex items-center justify-center text-sm font-mono
                      ${isHighlighted 
                        ? 'bg-teal-600/50 border border-teal-400 text-white' 
                        : 'bg-gray-800 border border-gray-700 text-gray-400'}
                    `}
                  >
                    {value.toFixed(1)}
                  </div>
                );
              })}
            </div>
          </GlowingBox>
          
          <div className="mt-6 p-3 bg-gray-900/50 rounded-lg border border-gray-700 w-full max-w-[250px]">
            <h4 className="text-sm font-semibold text-blue-300 mb-1">Benefits of Pooling</h4>
            <ul className="text-xs text-gray-300 list-disc pl-4 space-y-1">
              <li>Reduces spatial dimensions by 75%</li>
              <li>Preserves important features</li>
              <li>Makes detection more robust to position</li>
              <li>Reduces overfitting</li>
            </ul>
          </div>
        </div>
      </div>
    </PanelContainer>
  );
};

export default PoolingPanel;