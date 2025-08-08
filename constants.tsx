import React from 'react';
import { AlertLevel, Sensor } from './types';

export const ALERT_LEVELS: Record<AlertLevel, { colorClass: string; colorValue: string; bgColor: string; icon: React.ReactNode }> = {
  [AlertLevel.Info]: {
    colorClass: 'text-sky-300',
    colorValue: '#7dd3fc',
    bgColor: 'bg-sky-900/50',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  },
  [AlertLevel.Yellow]: {
    colorClass: 'text-yellow-300',
    colorValue: '#fde047',
    bgColor: 'bg-yellow-900/50',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>,
  },
  [AlertLevel.Orange]: {
    colorClass: 'text-orange-300',
    colorValue: '#fdba74',
    bgColor: 'bg-orange-900/50',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.001-1.742 3.001H4.42c-1.532 0-2.492-1.667-1.742-3.001l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1.75-5.75a.75.75 0 00-1.5 0v3a.75.75 0 001.5 0v-3z" clipRule="evenodd" /></svg>,
  },
  [AlertLevel.Red]: {
    colorClass: 'text-red-300',
    colorValue: '#fca5a5',
    bgColor: 'bg-red-900/50',
    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>,
  },
};

export const SENSORS: Sensor[] = [
  { id: 'acoustic-1', name: 'Acoustic Sensors', type: 'Acoustic', status: 'online' },
  { id: 'spatial-1', name: 'Spatial/LiDAR Grid', type: 'Spatial', status: 'online' },
  { id: 'network-1', name: 'Network Density Trackers', type: 'Network', status: 'online' },
  { id: 'optical-1', name: 'Optical Analysis Units', type: 'Optical', status: 'online' },
  { id: 'env-1', name: 'Environmental Monitors', type: 'Environmental', status: 'online' },
];

export const MAP_ZONES = [
    { id: 'zone-a', name: 'Zone A: Main Plaza', top: '25%', left: '30%', size: 32 },
    { id: 'zone-b', name: 'Zone B: East Gate', top: '50%', left: '70%', size: 24 },
    { id: 'zone-c', name: 'Zone C: West Corridor', top: '60%', left: '10%', size: 20 },
    { id: 'zone-d', name: 'Zone D: North Entrance', top: '10%', left: '55%', size: 28 },
];