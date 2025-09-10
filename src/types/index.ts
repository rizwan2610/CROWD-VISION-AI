export interface Camera {
  id: string;
  name: string;
  location: string;
  status: 'online' | 'offline';
  streamUrl: string;
}

export interface CrowdDensity {
  zone: string;
  count: number;
  capacity: number;
  level: 'safe' | 'moderate' | 'overcrowded';
  coordinates: { x: number; y: number; width: number; height: number };
}

export interface FaceMatch {
  id: string;
  name: string;
  confidence: number;
  timestamp: Date;
  cameraId: string;
  status: 'wanted' | 'missing' | 'vip' | 'staff';
  imageUrl: string;
}

export interface Alert {
  id: string;
  type: 'stampede' | 'medical' | 'security' | 'overcrowding' | 'unauthorized';
  message: string;
  priority: 'high' | 'medium' | 'low';
  timestamp: Date;
  location: string;
  resolved: boolean;
}

export interface SystemStats {
  totalCameras: number;
  activeCameras: number;
  currentCrowdCount: number;
  densityPercentage: number;
  entryRate: number;
  exitRate: number;
  averageResponseTime: number;
}