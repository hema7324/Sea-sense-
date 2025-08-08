import React, { useState, useEffect, useCallback } from 'react';
import Map from './Map';
import AlertFeed from './AlertFeed';
import SensorStatus from './SensorStatus';
import ControlPanel from './ControlPanel';
import DataControl from './DataControl'; // New component
import { SENSORS, MAP_ZONES } from '../constants';
import type { Sensor, Alert, CrowdData, GeneratedRiskAssessment } from '../types';
import { AlertLevel } from '../types';

/**
 * Simulates a risk assessment based on crowd data using a deterministic scoring model.
 * This replaces the backend Gemini API call.
 * @param data - The current crowd data.
 * @returns A generated risk assessment object.
 */
const simulateRiskAssessment = (data: CrowdData): GeneratedRiskAssessment => {
    let score = 0;
    const descriptionParts: string[] = [];

    // Density score
    if (data.density > 95) {
        score += 50;
        descriptionParts.push(`Extreme density (${data.density.toFixed(0)}%).`);
    } else if (data.density > 85) {
        score += 30;
        descriptionParts.push(`High density (${data.density.toFixed(0)}%).`);
    } else if (data.density > 70) {
        score += 15;
        descriptionParts.push(`Moderate density (${data.density.toFixed(0)}%).`);
    }

    // Flow score
    if (data.flow < 10) {
        score += 40;
        descriptionParts.push(`Critically low flow (${data.flow.toFixed(0)}%).`);
    } else if (data.flow < 20) {
        score += 25;
        descriptionParts.push(`Restricted flow (${data.flow.toFixed(0)}%).`);
    } else if (data.flow < 40) {
        score += 10;
        descriptionParts.push(`Slowed flow (${data.flow.toFixed(0)}%).`);
    }

    // Noise score
    if (data.noiseLevel > 80) {
        score += 30;
        descriptionParts.push(`High panic noise levels (${data.noiseLevel.toFixed(0)}%).`);
    } else if (data.noiseLevel > 70) {
        score += 15;
        descriptionParts.push(`Elevated noise levels (${data.noiseLevel.toFixed(0)}%).`);
    }

    // Temperature factor
    if (data.temperature > 35 && data.density > 70) {
        score += 10;
        descriptionParts.push(`High temperature (${data.temperature.toFixed(1)}°C) is an aggravating factor.`);
    }

    let alertLevel: AlertLevel = AlertLevel.Info;
    let paMessage = "Attention: All systems are operating normally. Enjoy the event.";
    let dispatchMessage = "Situation nominal. No dispatch required.";

    if (score >= 80) { // Red
        alertLevel = AlertLevel.Red;
        paMessage = "DANGER! DANGER! Please move away from the central areas immediately. A crowd crush is imminent. Follow directions from staff. خطرہ! خطرہ! برائے مہربانی فوری طور پر مرکزی علاقوں سے ہٹ جائیں۔ بھیڑ میں کچلنے کا شدید خطرہ ہے۔ عملے کی ہدایات پر عمل کریں۔";
        dispatchMessage = "CODE RED: Crowd crush imminent at [Location]. All available units respond immediately. Initiate evacuation protocols.";
        descriptionParts.unshift("CRITICAL RISK:");
    } else if (score >= 50) { // Orange
        alertLevel = AlertLevel.Orange;
        paMessage = "Attention: The area is becoming very crowded. Please consider moving to less congested zones to ensure smooth flow. توجہ فرمائیں: علاقہ بہت بھیڑ والا ہو رہا ہے۔ برائے مہربانی نقل و حرکت کو یقینی بنانے کے لیے کم بھیڑ والے علاقوں کی طرف جائیں۔";
        dispatchMessage = "ORANGE ALERT: High density and low flow at [Location]. Dispatch team to monitor and guide crowd flow.";
        descriptionParts.unshift("High risk situation developing.");
    } else if (score >= 20) { // Yellow
        alertLevel = AlertLevel.Yellow;
        paMessage = "Attention: Some areas are experiencing increased crowding. Please be mindful of your surroundings. توجہ فرمائیں: کچھ علاقوں میں بھیڑ بڑھ رہی ہے۔ براہ کرم اپنے اردگرد کا خیال رکھیں۔";
        dispatchMessage = "YELLOW ALERT: Monitor [Location] for increasing density and flow issues.";
        descriptionParts.unshift("Elevated risk detected.");
    }

    if (descriptionParts.length === 0) {
        descriptionParts.push("All metrics are within normal parameters. Crowd conditions are stable and safe.");
    }

    return {
        alertLevel: alertLevel,
        description: descriptionParts.join(' '),
        paMessage: paMessage,
        dispatchMessage: dispatchMessage
    };
};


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

  const runAssessment = useCallback((dataToAssess: CrowdData) => {
    setIsLoading(true);

    // Simulate sensor status changes
    setSensors(prevSensors => prevSensors.map(s => ({
        ...s,
        status: Math.random() > 0.95 ? 'offline' : 'online'
    })));

    // Get new assessment from local simulation
    const assessment = simulateRiskAssessment(dataToAssess);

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