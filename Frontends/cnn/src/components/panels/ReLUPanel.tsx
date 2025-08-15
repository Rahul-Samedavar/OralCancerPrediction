import React from 'react';
import PanelContainer from '../ui/PanelContainer';
import GlowingBox from '../ui/GlowingBox';
import FeatureMap from '../ui/FeatureMap';
import { ArrowRight } from 'lucide-react';

const ReLUPanel: React.FC = () => {
  // Sample feature map data with negative values
  const beforeReLUData = [
    [0.5, -0.3, 0.8, -0.7, 0.2, 0.9],
    [-0.6, 0.4, -0.2, 0.5, -0.8, 0.1],
    [0.7, -0.5, 0.3, -0.9, 0.2, -0.4],
    [-0.1, 0.6, -0.3, 0.8, -0.5, 0.2],
    [0.9, -0.2, 0.4, -0.7, 0.3, -0.6],
    [-0.8, 0.1, -0.5, 0.3, -0.9, 0.7]
  ];
  
  // ReLU applied: max(0, x)
  const afterReLUData = beforeReLUData.map(row => 
    row.map(value => Math.max(0, value))
  );

  return (
    <PanelContainer
      title="ReLU Activation"
      description="The Rectified Linear Unit (ReLU) introduces non-linearity to the network by converting all negative values to zero, allowing the network to learn complex patterns."
      panelNumber={3}
    >
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
        <div className="flex-1 flex flex-col items-center">
          <h3 className="text-xl font-semibold text-gray-100 mb-4">Before ReLU</h3>
          <GlowingBox color="from-red-500 to-blue-500" className="w-full max-w-[280px]">
            <FeatureMap size={6} data={beforeReLUData} colorIntensity={true} />
          </GlowingBox>
          <p className="mt-3 text-sm text-gray-400 max-w-[280px] text-center">
            Feature map contains both positive and negative values
          </p>
        </div>
        
        <div className="flex flex-col items-center justify-center py-4">
          <div className="relative px-8">
            <ArrowRight size={40} className="text-purple-500" />
            <div className="absolute top-[-24px] left-1/2 transform -translate-x-1/2 bg-purple-900/60 px-3 py-1 rounded-md border border-purple-700">
              <code className="text-xs text-purple-200">f(x) = max(0, x)</code>
            </div>
          </div>
          
          <div className="mt-4 bg-gray-900 rounded-lg p-3 border border-gray-700">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-red-500/60 rounded-sm mr-2"></div>
              <span className="text-xs text-gray-300">Negative values</span>
            </div>
            <div className="flex items-center mt-1">
              <div className="w-4 h-4 bg-blue-500/60 rounded-sm mr-2"></div>
              <span className="text-xs text-gray-300">Positive values</span>
            </div>
          </div>
        </div>
        
        <div className="flex-1 flex flex-col items-center">
          <h3 className="text-xl font-semibold text-gray-100 mb-4">After ReLU</h3>
          <GlowingBox color="from-blue-500 to-cyan-500" className="w-full max-w-[280px]">
            <FeatureMap size={6} data={afterReLUData} colorIntensity={true} />
          </GlowingBox>
          <p className="mt-3 text-sm text-gray-400 max-w-[280px] text-center">
            Negative values are replaced with zeros, introducing non-linearity
          </p>
        </div>
      </div>
      
      <div className="mt-12 p-4 bg-gray-900/50 rounded-lg border border-gray-700">
        <h4 className="text-lg font-semibold text-blue-300 mb-2">Why Non-Linearity Matters</h4>
        <p className="text-gray-300 text-sm">
          Without non-linear activation functions like ReLU, the neural network would only be able to learn linear 
          relationships in the data, significantly limiting its ability to solve complex problems. ReLU enables the 
          network to model more complex functions while being computationally efficient.
        </p>
      </div>
    </PanelContainer>
  );
};

export default ReLUPanel;