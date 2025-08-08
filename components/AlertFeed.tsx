
import React from 'react';
import Card from './shared/Card';
import { Alert } from '../types';
import { ALERT_LEVELS } from '../constants';

interface AlertFeedProps {
  alerts: Alert[];
  isLoading: boolean;
}

const AlertItem: React.FC<{ alert: Alert }> = ({ alert }) => {
  const config = ALERT_LEVELS[alert.level];

  return (
    <div className={`p-3 rounded-lg border-l-4 ${config.bgColor}`} style={{ borderColor: config.color.replace('text-', '').replace('-300', '') }}>
      <div className="flex items-center justify-between mb-1">
        <div className={`flex items-center font-bold ${config.color}`}>
          <span className="mr-2">{config.icon}</span>
          {alert.level} Alert: {alert.location}
        </div>
        <span className="text-xs text-slate-400">{alert.timestamp}</span>
      </div>
      <p className="text-slate-300 text-sm pl-7">{alert.description}</p>
    </div>
  );
};


const AlertFeed: React.FC<AlertFeedProps> = ({ alerts, isLoading }) => {
  return (
    <Card title="Live Alert Feed" className="h-full" icon={
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
    }>
      <div className="space-y-3 h-[380px] overflow-y-auto pr-2">
        {isLoading && alerts.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-slate-400">
              <svg className="animate-spin mx-auto h-8 w-8 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <p className="mt-2">Initializing AI Core and awaiting first assessment...</p>
            </div>
          </div>
        )}
        {alerts.length > 0 && alerts.map(alert => <AlertItem key={alert.id} alert={alert} />)}
        {alerts.length === 0 && !isLoading && <p className="text-slate-400">No alerts to display. System is nominal.</p>}
      </div>
    </Card>
  );
};

export default AlertFeed;
