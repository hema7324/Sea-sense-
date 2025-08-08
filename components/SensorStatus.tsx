
import React from 'react';
import Card from './shared/Card';
import { Sensor } from '../types';

interface SensorStatusProps {
  sensors: Sensor[];
}

const StatusIcon: React.FC<{ status: Sensor['status'] }> = ({ status }) => {
  const classes = {
    online: 'bg-green-500',
    offline: 'bg-red-500',
    warning: 'bg-yellow-500',
  };
  return <span className={`inline-block w-3 h-3 rounded-full ${classes[status]}`}></span>;
};

const SensorStatus: React.FC<SensorStatusProps> = ({ sensors }) => {
  return (
    <Card title="Sensor Network Status" className="h-full" icon={
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071a10 10 0 0114.142 0M1.394 8.111a15 15 0 0121.213 0" />
        </svg>
    }>
      <ul className="space-y-3">
        {sensors.map(sensor => (
          <li key={sensor.id} className="flex items-center justify-between p-2 rounded-md bg-slate-700/50">
            <span className="text-slate-300">{sensor.name}</span>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium capitalize text-slate-400">{sensor.status}</span>
              <StatusIcon status={sensor.status} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default SensorStatus;
