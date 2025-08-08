
import React from 'react';
import Card from './shared/Card';
import { Alert, CrowdData } from '../types';
import { ALERT_LEVELS, MAP_ZONES } from '../constants';

interface MapProps {
  crowdData: CrowdData;
  latestAlert: Alert | null;
}

const Map: React.FC<MapProps> = ({ crowdData, latestAlert }) => {
  const getDensityColor = (density: number) => {
    if (density > 85) return 'bg-red-500/60 border-red-300';
    if (density > 60) return 'bg-orange-500/60 border-orange-300';
    if (density > 40) return 'bg-yellow-500/60 border-yellow-300';
    return 'bg-green-500/60 border-green-300';
  };
  
  const getFlowAnimation = (flow: number) => {
    if (flow < 20) return 'animate-pulse';
    if (flow < 60) return '';
    return 'animate-ping once';
  }

  return (
    <Card title="Real-time Crowd Map" className="h-[450px]" icon={
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
    }>
      <div className="relative w-full h-full bg-slate-700/30 rounded-md overflow-hidden border border-slate-700">
        {/* Satellite map background */}
        <img 
            src="https://images.unsplash.com/photo-1561436427-b3a164a2c620?q=80&w=2080&auto=format&fit=crop&ixlib=rb-4.0.3"
            alt="Satellite map of event area"
            className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Zones */}
        {MAP_ZONES.map(zone => (
            <div 
                key={zone.id}
                className={`absolute rounded-full transition-all duration-1000 ease-in-out border-2 ${getDensityColor(crowdData.density)} ${getFlowAnimation(crowdData.flow)}`}
                style={{ top: zone.top, left: zone.left, width: `${zone.size}px`, height: `${zone.size}px`}}
                title={`${zone.name} - Density: ${crowdData.density.toFixed(0)}%`}
            ></div>
        ))}

        {/* Alert Zone */}
        {latestAlert && MAP_ZONES.find(z => z.name.includes(latestAlert.location)) && (
            <div
                className={`absolute rounded-full animate-pulse border-4`}
                style={{
                    borderColor: ALERT_LEVELS[latestAlert.level].color.replace('text-', '').replace('-300', ''), // hacky way to get color name
                    top: MAP_ZONES.find(z => z.name.includes(latestAlert!.location))!.top,
                    left: MAP_ZONES.find(z => z.name.includes(latestAlert!.location))!.left,
                    width: `${MAP_ZONES.find(z => z.name.includes(latestAlert!.location))!.size + 20}px`,
                    height: `${MAP_ZONES.find(z => z.name.includes(latestAlert!.location))!.size + 20}px`,
                    transform: 'translate(-10px, -10px)',
                    boxShadow: `0 0 20px 5px ${ALERT_LEVELS[latestAlert.level].color.replace('text-', '').replace('-300', '')}`
                }}
                title={`ALERT: ${latestAlert.level} at ${latestAlert.location}`}
            ></div>
        )}
      </div>
    </Card>
  );
};

export default Map;
