import { Camera, CrowdDensity, FaceMatch, Alert, SystemStats } from '../types';

export const mockCameras: Camera[] = [
  { id: 'cam-01', name: 'Main Entrance', location: 'North Gate', status: 'online', streamUrl: 'https://www.japjitravel.com/blog/wp-content/uploads/2023/02/kumbh-mela-entry-gate.jpg' },
  { id: 'cam-02', name: 'Stage Area', location: 'Central Plaza', status: 'online', streamUrl: 'https://test1.latestly.com/uploads/images/2025/01/maha-kumbh-mela.jpg?width=380&height=241&quality=70' },
  { id: 'cam-03', name: 'Food Court', location: 'West Wing', status: 'online', streamUrl: 'https://th-i.thgim.com/public/migration_catalog/article10448310.ece/alternates/LANDSCAPE_1200/VEPVVHI-W005_G0%2B09THLUNCH.jpg.jpg' },
  { id: 'cam-04', name: 'Emergency Exit', location: 'South Gate', status: 'offline', streamUrl: 'http://assets.bwbx.io/images/ilM975vGuFmo/v1/-1x-1.jpg' },
];

export const mockCrowdDensity: CrowdDensity[] = [
  { zone: 'North Gate', count: 245, capacity: 300, level: 'moderate', coordinates: { x: 20, y: 15, width: 80, height: 60 } },
  { zone: 'Central Plaza', count: 890, capacity: 1000, level: 'overcrowded', coordinates: { x: 150, y: 80, width: 120, height: 100 } },
  { zone: 'West Wing', count: 156, capacity: 400, level: 'safe', coordinates: { x: 50, y: 200, width: 90, height: 70 } },
  { zone: 'South Gate', count: 67, capacity: 200, level: 'safe', coordinates: { x: 200, y: 250, width: 70, height: 50 } },
];

export const mockFaceMatches: FaceMatch[] = [
  { id: 'fm-01', name: 'TAMIL SELVAN', confidence: 94.2, timestamp: new Date(), cameraId: 'cam-01', status: 'staff', imageUrl: 'https://pbs.twimg.com/media/E1BYaaWUUAAIccz.jpg' },
  { id: 'fm-02', name: 'ARUN KARTHICK', confidence: 87.6, timestamp: new Date(Date.now() - 120000), cameraId: 'cam-02', status: 'wanted', imageUrl: 'https://i.pinimg.com/originals/20/57/2b/20572baabbf418db9cfb52c5026fdce1.jpg' },
  { id: 'fm-03', name: 'AISHWARYA', confidence: 91.8, timestamp: new Date(Date.now() - 300000), cameraId: 'cam-03', status: 'vip', imageUrl: 'https://tse3.mm.bing.net/th/id/OIP.Bz97LU8M1hBWqUCsE7y8PQHaH3?pid=Api&P=0&h=220' },
];

export const mockAlerts: Alert[] = [
  { id: 'alert-01', type: 'overcrowding', message: 'High crowd density detected in Central Plaza', priority: 'high', timestamp: new Date(), location: 'Central Plaza', resolved: false },
  { id: 'alert-02', type: 'medical', message: 'Medical emergency reported near Stage Area', priority: 'high', timestamp: new Date(Date.now() - 180000), location: 'Stage Area', resolved: false },
  { id: 'alert-03', type: 'security', message: 'Unauthorized access attempt at South Gate', priority: 'medium', timestamp: new Date(Date.now() - 450000), location: 'South Gate', resolved: true },
  { id: 'alert-04', type: 'stampede', message: 'Crowd movement pattern suggests potential stampede risk', priority: 'high', timestamp: new Date(Date.now() - 600000), location: 'North Gate', resolved: true },
];

export const mockStats: SystemStats = {
  totalCameras: 12,
  activeCameras: 11,
  currentCrowdCount: 1358,
  densityPercentage: 68,
  entryRate: 45,
  exitRate: 32,
  averageResponseTime: 2.4,
};