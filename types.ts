
export enum AlertLevel {
  Info = "Info",
  Yellow = "Yellow",
  Orange = "Orange",
  Red = "Red",
}

export interface Sensor {
  id: string;
  name: string;
  type: 'Acoustic' | 'Spatial' | 'Network' | 'Optical' | 'Environmental';
  status: 'online' | 'offline' | 'warning';
}

export interface Alert {
  id: string;
  timestamp: string;
  level: AlertLevel;
  location: string;
  description: string;
  paMessage: string;
  dispatchMessage: string;
}

export interface CrowdData {
  density: number; // 0 to 100
  flow: number; // 0 to 100
  noiseLevel: number; // 0 to 100
  temperature: number; // in Celsius
}

export interface GeneratedRiskAssessment {
    alertLevel: AlertLevel;
    description: string;
    paMessage: string;
    dispatchMessage: string;
}
