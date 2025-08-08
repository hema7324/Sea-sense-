
import React from 'react';
import Card from './shared/Card';
import Button from './shared/Button';
import { CrowdData } from '../types';

interface DataControlProps {
  crowdData: CrowdData;
  setCrowdData: React.Dispatch<React.SetStateAction<CrowdData>>;
  onRunAssessment: () => void;
  isSimulating: boolean;
  setIsSimulating: React.Dispatch<React.SetStateAction<boolean>>;
  isLoading: boolean;
}

const DataControl: React.FC<DataControlProps> = ({
  crowdData,
  setCrowdData,
  onRunAssessment,
  isSimulating,
  setIsSimulating,
  isLoading
}) => {
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCrowdData(prev => ({ ...prev, [e.target.name]: Number(e.target.value) }));
  };

  return (
    <Card title="System Input & Simulation" className="h-full" icon={
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 16v-2m8-8h-2M4 12H2m15.364 6.364l-1.414-1.414M6.05 6.05L4.636 4.636m12.728 0l-1.414 1.414M6.05 17.95l1.414-1.414" /></svg>
    }>
      <div className="space-y-6">
        {/* Live Simulation Toggle */}
        <div>
          <h4 className="font-semibold text-slate-300 mb-3">Live Simulation</h4>
          <div className="flex items-center justify-between p-3 rounded-md bg-slate-900/70 border border-slate-700">
            <span className={`font-medium ${isSimulating ? 'text-cyan-400' : 'text-slate-400'}`}>
              {isSimulating ? 'Active' : 'Paused'}
            </span>
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-cyan-500 ${isSimulating ? 'bg-cyan-600' : 'bg-slate-600'}`}
            >
              <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300 ease-in-out ${isSimulating ? 'translate-x-6' : 'translate-x-1'}`} />
            </button>
          </div>
        </div>

        {/* Manual Controls */}
        <div className={isSimulating ? 'opacity-50' : ''}>
          <h4 className="font-semibold text-slate-300 mb-2">Manual Controls</h4>
          <div className="space-y-4">
            {/* Density */}
            <div>
              <label htmlFor="density" className="flex justify-between text-sm font-medium text-slate-400">
                <span>Crowd Density</span>
                <span>{crowdData.density.toFixed(0)}%</span>
              </label>
              <input type="range" id="density" name="density" min="0" max="100" value={crowdData.density} onChange={handleSliderChange} disabled={isSimulating} className="mt-1" />
            </div>
            {/* Flow */}
            <div>
                <label htmlFor="flow" className="flex justify-between text-sm font-medium text-slate-400">
                    <span>Crowd Flow</span>
                    <span>{crowdData.flow.toFixed(0)}%</span>
                </label>
                <input type="range" id="flow" name="flow" min="0" max="100" value={crowdData.flow} onChange={handleSliderChange} disabled={isSimulating} className="mt-1" />
            </div>
            {/* Noise */}
            <div>
                <label htmlFor="noiseLevel" className="flex justify-between text-sm font-medium text-slate-400">
                    <span>Noise Level</span>
                    <span>{crowdData.noiseLevel.toFixed(0)}%</span>
                </label>
                <input type="range" id="noiseLevel" name="noiseLevel" min="0" max="100" value={crowdData.noiseLevel} onChange={handleSliderChange} disabled={isSimulating} className="mt-1" />
            </div>
            {/* Temperature */}
            <div>
                <label htmlFor="temperature" className="flex justify-between text-sm font-medium text-slate-400">
                    <span>Temperature</span>
                    <span>{crowdData.temperature.toFixed(1)}°C</span>
                </label>
                <input type="range" id="temperature" name="temperature" min="10" max="45" step="0.1" value={crowdData.temperature} onChange={handleSliderChange} disabled={isSimulating} className="mt-1" />
            </div>
          </div>
        </div>
        
        <Button onClick={onRunAssessment} disabled={isSimulating || isLoading} isLoading={isLoading && !isSimulating} className="w-full">
            Run Manual Assessment
        </Button>
      </div>
    </Card>
  );
};

export default DataControl;
