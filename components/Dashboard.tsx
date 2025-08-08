import React, { useState, useEffect, useCallback } from 'react';
import Map from './Map';
import AlertFeed from './AlertFeed';
import SensorStatus from './SensorStatus';
import ControlPanel from './ControlPanel';
import DataControl from './DataControl'; // New component
import { generateRiskAssessment } from '../services/geminiService';
import { SENSORS, MAP_ZONES } from '../constants';
import type { Sensor, Alert, CrowdData } from '../types';
import { AlertLevel } from '../types';

const Dashboard: React.FC = () => {
  const [sensors, setSensors] = useState<Sensor[]>(SENSORS);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [crowdData, setCrowdData] = useState<CrowdData>({
    density: 45,
    flow: 80,
    noiseLevel: 20,
    temperature: 28,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);

  const runAssessment = useCallback(async (dataToAssess: CrowdData) => {
    setIsLoading(true);

    // Simulate sensor status changes
    setSensors(prevSensors => prevSensors.map(s => ({
        ...s,
        status: Math.random() > 0.95 ? 'offline' : 'online'
    })));

    // Get new assessment from Gemini
    const assessment = await generateRiskAssessment(dataToAssess);

    // Create and add new alert
    const newAlert: Alert = {
        id: new Date().toISOString(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit'}),
        level: assessment.alertLevel,
        location: MAP_ZONES[Math.floor(Math.random() * MAP_ZONES.length)].name.split(':')[0],
        description: assessment.description,
        paMessage: assessment.paMessage,
        dispatchMessage: assessment.dispatchMessage,
    };
    
    if (newAlert.level !== AlertLevel.Info) {
        setAlerts(prevAlerts => [newAlert, ...prevAlerts].slice(0, 20));
    } else {
        console.log("Info status:", assessment.description);
    }
    
    setIsLoading(false);
  }, []);

  const simulationTick = useCallback(() => {
    const newCrowdData: CrowdData = {
        density: Math.min(99, crowdData.density + (Math.random() * 10 - 4)),
        flow: Math.max(5, crowdData.flow + (Math.random() * 20 - 10)),
        noiseLevel: Math.min(95, Math.max(10, crowdData.noiseLevel + (Math.random() * 15 - 5))),
        temperature: crowdData.temperature + (Math.random() * 0.2 - 0.1),
    };
    setCrowdData(newCrowdData);
    runAssessment(newCrowdData);
  }, [crowdData, runAssessment]);


  useEffect(() => {
    // Run assessment on initial load
    runAssessment(crowdData);

    if (isSimulating) {
      const interval = setInterval(simulationTick, 10000); // Update every 10 seconds
      return () => clearInterval(interval);
    }
    
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSimulating]); // Only restart interval when simulation is toggled

  const latestAlert = alerts.length > 0 ? alerts[0] : null;

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3">
                <Map crowdData={crowdData} latestAlert={latestAlert} />
            </div>
            <div className="lg:col-span-1">
                <SensorStatus sensors={sensors} />
            </div>
            <div className="lg:col-span-2">
                <AlertFeed alerts={alerts} isLoading={isLoading && alerts.length === 0} />
            </div>
            <div className="lg:col-span-1">
                <DataControl
                    crowdData={crowdData}
                    setCrowdData={setCrowdData}
                    onRunAssessment={() => runAssessment(crowdData)}
                    isSimulating={isSimulating}
                    setIsSimulating={setIsSimulating}
                    isLoading={isLoading}
                />
            </div>
            <div className="lg:col-span-1">
                <ControlPanel latestAlert={latestAlert} isLoading={isLoading} />
            </div>
        </div>
    </div>
  );
};

export default Dashboard;