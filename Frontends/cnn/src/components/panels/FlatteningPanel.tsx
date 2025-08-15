import React, { useState } from 'react';
import PanelContainer from '../ui/PanelContainer';
import GlowingBox from '../ui/GlowingBox';
import { ChevronRight, BarChart3 } from 'lucide-react';

const FlatteningPanel: React.FC = () => {
  // Classes for prediction
  const classes = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  
  // Prediction probabilities - highest for '5'
  const [probabilities, setProbabilities] = useState([
    0.01, 0.02, 0.03, 0.05, 0.08, 0.65, 0.05, 0.04, 0.05, 0.02
  ]);
  
  return (
    <PanelContainer
      title="Flattening and Fully Connected Layer"
      description="The final stage of a CNN involves flattening the feature maps into a single vector and passing it through fully connected layers to make predictions."
      panelNumber={6}
    >
      <div className="flex flex-col lg:flex-row items-start justify-center gap-8">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-100 mb-4">Feature Maps to Vector</h3>
          
          <div className="flex flex-col items-center space-y-4">
            {/* Feature maps */}
            <div className="grid grid-cols-2 grid-rows-2 gap-2">
              {Array(4).fill(0).map((_, i) => (
                <GlowingBox 
                  key={i} 
                  color={
                    i === 0 ? "from-blue-500 to-blue-600" :
                    i === 1 ? "from-purple-500 to-purple-600" :
                    i === 2 ? "from-pink-500 to-pink-600" :
                    "from-teal-500 to-teal-600"
                  }
                  className="w-[80px] h-[80px]"
                >
                  <div className="grid grid-cols-3 grid-rows-3 gap-[1px] h-full">
                    {Array(9).fill(0).map((_, j) => (
                      <div 
                        key={j} 
                        className="bg-gray-900/80 flex items-center justify-center"
                        style={{
                          opacity: Math.random() * 0.5 + 0.5
                        }}
                      ></div>
                    ))}
                  </div>
                </GlowingBox>
              ))}
            </div>
            
            {/* Arrow down */}
            <ChevronRight size={40} className="transform rotate-90 text-blue-500" />
            
            {/* Flattened vector */}
            <GlowingBox color="from-blue-500 to-purple-500" className="w-full max-w-[320px]">
              <div className="grid grid-cols-9 gap-[1px] p-1">
                {Array(36).fill(0).map((_, i) => {
                  const colorClass = 
                    i < 9 ? "bg-blue-600/30" :
                    i < 18 ? "bg-purple-600/30" :
                    i < 27 ? "bg-pink-600/30" :
                    "bg-teal-600/30";
                  
                  return (
                    <div key={i} className={`h-5 ${colorClass} rounded-sm`}></div>
                  );
                })}
              </div>
            </GlowingBox>
            
            <div className="mt-2 p-3 bg-gray-900/50 rounded-lg border border-gray-700 w-full max-w-[320px]">
              <h4 className="text-sm font-semibold text-blue-300 mb-1">Flattening</h4>
              <p className="text-xs text-gray-300">
                The 2D feature maps are converted into a 1D vector by arranging all the values in a single row.
                This allows the network to transition from convolutional layers to fully connected layers.
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-center">
          <ChevronRight size={40} className="hidden lg:block text-blue-500" />
          <ChevronRight size={40} className="block lg:hidden transform rotate-90 text-blue-500" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-100 mb-4">Fully Connected Network</h3>
          
          <div className="flex flex-col items-center">
            {/* Neural network visualization */}
            <div className="relative w-full h-[280px] bg-gray-900/30 rounded-lg border border-gray-800">
              {/* Input neurons */}
              <div className="absolute left-[10%] top-0 bottom-0 flex flex-col justify-center space-y-1">
                {Array(10).fill(0).map((_, i) => (
                  <div 
                    key={i} 
                    className="w-4 h-4 rounded-full bg-blue-500 shadow-md shadow-blue-500/50"
                  ></div>
                ))}
              </div>
              
              {/* Hidden layer 1 */}
              <div className="absolute left-[40%] top-0 bottom-0 flex flex-col justify-center space-y-1">
                {Array(8).fill(0).map((_, i) => (
                  <div 
                    key={i} 
                    className="w-4 h-4 rounded-full bg-purple-500 shadow-md shadow-purple-500/50"
                  ></div>
                ))}
              </div>
              
              {/* Output neurons */}
              <div className="absolute right-[15%] top-0 bottom-0 flex flex-col justify-center space-y-1">
                {Array(10).fill(0).map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-4 h-4 rounded-full ${
                      i === 5 ? 'bg-green-500 shadow-md shadow-green-500/50 scale-150' : 
                      'bg-pink-500 shadow-md shadow-pink-500/50'
                    }`}
                  ></div>
                ))}
              </div>
              
              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <g>
                  {/* Sample connections from input to hidden */}
                  {Array(30).fill(0).map((_, i) => {
                    const startX = "10%";
                    const startY = (i % 10) * 28 + 45;
                    const endX = "40%";
                    const endY = (i % 8) * 35 + 54;
                    
                    return (
                      <line 
                        key={`i-h-${i}`}
                        x1={startX} 
                        y1={startY} 
                        x2={endX} 
                        y2={endY} 
                        stroke="rgba(139, 92, 246, 0.15)" 
                        strokeWidth="1"
                      />
                    );
                  })}
                  
                  {/* Sample connections from hidden to output */}
                  {Array(30).fill(0).map((_, i) => {
                    const startX = "40%";
                    const startY = (i % 8) * 35 + 54;
                    const endX = "85%";
                    const endY = (i % 10) * 28 + 45;
                    const isToFive = (i % 10) === 5;
                    
                    return (
                      <line 
                        key={`h-o-${i}`}
                        x1={startX} 
                        y1={startY} 
                        x2={endX} 
                        y2={endY} 
                        stroke={isToFive ? "rgba(16, 185, 129, 0.6)" : "rgba(219, 39, 119, 0.15)"} 
                        strokeWidth={isToFive ? "2" : "1"}
                      />
                    );
                  })}
                </g>
              </svg>
            </div>
            
            {/* Class probabilities */}
            <div className="mt-8 w-full max-w-[320px]">
              <div className="flex items-center mb-2">
                <BarChart3 size={18} className="text-green-400 mr-2" />
                <h4 className="text-md font-semibold text-green-300">Prediction: "5"</h4>
              </div>
              
              <div className="bg-gray-900/70 rounded-lg p-3 border border-gray-800">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                  <div>Class</div>
                  <div>Probability</div>
                </div>
                
                {classes.map((cls, i) => (
                  <div key={cls} className="flex items-center mb-1">
                    <div className="w-6 text-xs text-gray-300">{cls}</div>
                    <div className="flex-1 mx-2 h-5 bg-gray-800 rounded-sm overflow-hidden">
                      <div 
                        className={`h-full ${
                          i === 5 ? 'bg-green-500' : 'bg-blue-500'
                        } rounded-sm transition-all duration-500 ease-out`}
                        style={{ width: `${probabilities[i] * 100}%` }}
                      ></div>
                    </div>
                    <div className="w-10 text-right text-xs text-gray-300">
                      {(probabilities[i] * 100).toFixed(0)}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PanelContainer>
  );
};

export default FlatteningPanel;