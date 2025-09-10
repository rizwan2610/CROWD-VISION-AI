import React, { useState } from 'react';
import { Camera, Eye, EyeOff, Maximize2 } from 'lucide-react';
import Webcam from 'react-webcam';
import { Camera as CameraType } from '../types';
import { mockCameras } from '../data/mockData';

const DEVICE_CAMERA_ID = 'device-camera';

export const LiveFeeds: React.FC = () => {
  // Fix: Should be [0].id, not .id!
  const [selectedCamera, setSelectedCamera] = useState<string>(mockCameras[0].id);
  const [showOverlays, setShowOverlays] = useState(true);
  // Camera facing mode for toggling
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);

  const selectedCameraData = selectedCamera === DEVICE_CAMERA_ID
    ? null
    : mockCameras.find(cam => cam.id === selectedCamera);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Camera className="h-6 w-6 text-blue-400" />
          <span>Live CCTV Feeds</span>
        </h2>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowOverlays(!showOverlays)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              showOverlays
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                : 'bg-slate-700/50 text-slate-300 hover:text-white'
            }`}
          >
            {showOverlays ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
            <span>AI Overlays</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Camera Selection */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Camera Selection</h3>
            <div className="space-y-2">
              {mockCameras.map((camera) => (
                <button
                  key={camera.id}
                  onClick={() => setSelectedCamera(camera.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                    selectedCamera === camera.id
                      ? 'bg-blue-600/20 border border-blue-500/30'
                      : 'hover:bg-slate-700/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className={`font-medium ${selectedCamera === camera.id ? 'text-blue-400' : 'text-white'}`}>
                        {camera.name}
                      </div>
                      <div className="text-sm text-slate-400">{camera.location}</div>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${camera.status === 'online' ? 'bg-green-400' : 'bg-red-400'}`}></div>
                  </div>
                </button>
              ))}
              {/* Device Camera Option */}
              <button
                key={DEVICE_CAMERA_ID}
                onClick={() => setSelectedCamera(DEVICE_CAMERA_ID)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${
                  selectedCamera === DEVICE_CAMERA_ID
                    ? 'bg-blue-600/20 border border-blue-500/30'
                    : 'hover:bg-slate-700/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`font-medium ${selectedCamera === DEVICE_CAMERA_ID ? 'text-blue-400' : 'text-white'}`}>
                      Device Camera
                    </div>
                    <div className="text-sm text-slate-400">This Device</div>
                  </div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Main Video Feed */}
        <div className="lg:col-span-3">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 overflow-hidden">
            <div className="p-4 border-b border-slate-700/50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {selectedCameraData?.name || 'Device Camera'}
                  </h3>
                  <p className="text-slate-400">
                    {selectedCameraData?.location || 'This Device'}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      selectedCamera === DEVICE_CAMERA_ID
                        ? 'bg-green-400 animate-pulse'
                        : selectedCameraData?.status === 'online'
                        ? 'bg-green-400 animate-pulse'
                        : 'bg-red-400'
                    }`}
                  ></div>
                  <span
                    className={`text-sm font-medium ${
                      selectedCamera === DEVICE_CAMERA_ID ||
                      selectedCameraData?.status === 'online'
                        ? 'text-green-400'
                        : 'text-red-400'
                    }`}
                  >
                    {selectedCamera === DEVICE_CAMERA_ID
                      ? 'LIVE'
                      : selectedCameraData?.status === 'online'
                      ? 'LIVE'
                      : 'OFFLINE'}
                  </span>
                  <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors">
                    <Maximize2 className="h-4 w-4 text-slate-400" />
                  </button>
                </div>
              </div>
            </div>
            <div className="relative aspect-video bg-slate-900">
              {selectedCamera === DEVICE_CAMERA_ID ? (
                <>
                  <Webcam
                    audio={false}
                    className="w-full h-full object-cover"
                    videoConstraints={{
                      facingMode: { ideal: facingMode }, // Robust for all devices
                      width: { ideal: 1280 },
                      height: { ideal: 720 }
                    }}
                    onUserMediaError={(err) => setCameraError('Could not access device camera.')}
                  />
                  <button
                    onClick={() =>
                      setFacingMode(facingMode === 'user' ? 'environment' : 'user')
                    }
                    className="absolute top-4 right-4 bg-slate-800 text-white rounded p-2 shadow"
                  >
                    Switch Camera
                  </button>
                  {cameraError && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 text-red-500 font-bold">
                      {cameraError}
                    </div>
                  )}
                </>
              ) : (
                <>
                  <img
                    src={selectedCameraData?.streamUrl}
                    alt="Camera feed"
                    className="w-full h-full object-cover"
                  />
                  {showOverlays && selectedCameraData?.status === 'online' && (
                    <>
                      {/* AI Detection Overlays */}
                      <div className="absolute inset-0">
                        {/* Person Detection Boxes */}
                        <div className="absolute top-1/4 left-1/3 w-16 h-24 border-2 border-green-400 rounded">
                          <div className="bg-green-400 text-black px-2 py-1 text-xs rounded-br">
                            Person (89%)
                          </div>
                        </div>
                        <div className="absolute top-1/3 right-1/4 w-14 h-20 border-2 border-green-400 rounded">
                          <div className="bg-green-400 text-black px-2 py-1 text-xs rounded-br">
                            Person (76%)
                          </div>
                        </div>
                        <div className="absolute bottom-1/3 left-1/4 w-18 h-26 border-2 border-yellow-400 rounded">
                          <div className="bg-yellow-400 text-black px-2 py-1 text-xs rounded-br">
                            Person (92%)
                          </div>
                        </div>
                      </div>
                      {/* Crowd Density Overlay */}
                      <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur rounded-lg p-3">
                        <div className="text-white text-sm font-medium mb-2">Crowd Analysis</div>
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-slate-300">People Count:</span>
                            <span className="text-green-400 font-medium">23</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-300">Density:</span>
                            <span className="text-yellow-400 font-medium">Moderate</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-300">Movement:</span>
                            <span className="text-blue-400 font-medium">Normal</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
