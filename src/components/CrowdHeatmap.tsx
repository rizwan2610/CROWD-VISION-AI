import React from 'react';
import { Map, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { mockCrowdDensity } from '../data/mockData';

export const CrowdHeatmap: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Map className="h-6 w-6 text-blue-400" />
          <span>Crowd Density Heatmap</span>
        </h2>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg transition-colors">
            <ZoomIn className="h-4 w-4 text-slate-300" />
          </button>
          <button className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg transition-colors">
            <ZoomOut className="h-4 w-4 text-slate-300" />
          </button>
          <button className="p-2 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg transition-colors">
            <RotateCcw className="h-4 w-4 text-slate-300" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Interactive Map */}
        <div className="xl:col-span-3">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
            <div className="relative bg-slate-900 rounded-lg overflow-hidden" style={{ height: '500px' }}>
              {/* Background venue map */}
              <svg viewBox="0 0 400 300" className="w-full h-full">
                {/* Venue outline */}
                <rect x="10" y="10" width="380" height="280" fill="none" stroke="#475569" strokeWidth="2" />
                
                {/* Crowd density zones */}
                {mockCrowdDensity.map((zone, index) => (
                  <g key={zone.zone}>
                    <rect
                      x={zone.coordinates.x}
                      y={zone.coordinates.y}
                      width={zone.coordinates.width}
                      height={zone.coordinates.height}
                      fill={
                        zone.level === 'safe' ? '#10B981' :
                        zone.level === 'moderate' ? '#F59E0B' : '#EF4444'
                      }
                      fillOpacity="0.4"
                      stroke={
                        zone.level === 'safe' ? '#10B981' :
                        zone.level === 'moderate' ? '#F59E0B' : '#EF4444'
                      }
                      strokeWidth="2"
                      className="cursor-pointer hover:fillOpacity-60 transition-all"
                    />
                    <text
                      x={zone.coordinates.x + zone.coordinates.width / 2}
                      y={zone.coordinates.y + zone.coordinates.height / 2}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-white text-sm font-medium"
                    >
                      {zone.count}
                    </text>
                  </g>
                ))}
                
                {/* Camera positions */}
                <circle cx="30" cy="30" r="6" fill="#3B82F6" />
                <circle cx="200" cy="100" r="6" fill="#3B82F6" />
                <circle cx="80" cy="220" r="6" fill="#3B82F6" />
                <circle cx="320" cy="260" r="6" fill="#EF4444" />
              </svg>
              
              {/* Live update indicator */}
              <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur rounded-lg px-3 py-2">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-400 text-sm font-medium">Live</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Density Legend & Stats */}
        <div className="xl:col-span-1 space-y-4">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Density Legend</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-green-400 rounded"></div>
                <div>
                  <div className="text-green-400 font-medium">Safe</div>
                  <div className="text-slate-400 text-sm">0-60% capacity</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                <div>
                  <div className="text-yellow-400 font-medium">Moderate</div>
                  <div className="text-slate-400 text-sm">60-85% capacity</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-red-400 rounded"></div>
                <div>
                  <div className="text-red-400 font-medium">Overcrowded</div>
                  <div className="text-slate-400 text-sm">85%+ capacity</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Zone Details</h3>
            <div className="space-y-4">
              {mockCrowdDensity.map((zone) => (
                <div key={zone.zone} className="p-3 bg-slate-700/30 rounded-lg">
                  <div className="font-medium text-white">{zone.zone}</div>
                  <div className="text-sm text-slate-400 mt-1">
                    {zone.count}/{zone.capacity} people
                  </div>
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-slate-400 mb-1">
                      <span>Capacity</span>
                      <span>{Math.round((zone.count / zone.capacity) * 100)}%</span>
                    </div>
                    <div className="w-full bg-slate-600 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-300 ${
                          zone.level === 'safe' ? 'bg-green-400' :
                          zone.level === 'moderate' ? 'bg-yellow-400' : 'bg-red-400'
                        }`}
                        style={{ width: `${Math.min((zone.count / zone.capacity) * 100, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};