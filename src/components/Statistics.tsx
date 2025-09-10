import React from 'react';
import { BarChart3, TrendingUp, TrendingDown, Users, Clock } from 'lucide-react';
import { mockStats } from '../data/mockData';

export const Statistics: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <BarChart3 className="h-6 w-6 text-blue-400" />
          <span>Statistics & Reports</span>
        </h2>
        
        <div className="flex items-center space-x-2">
          <select className="bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white text-sm">
            <option>Last 24 Hours</option>
            <option>Last Week</option>
            <option>Last Month</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-slate-400 text-sm">Current Crowd Count</div>
              <div className="text-3xl font-bold text-white">{mockStats.currentCrowdCount.toLocaleString()}</div>
            </div>
            <Users className="h-8 w-8 text-blue-400" />
          </div>
          <div className="mt-4 flex items-center space-x-2">
            <TrendingUp className="h-4 w-4 text-green-400" />
            <span className="text-green-400 text-sm">+12% from yesterday</span>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-slate-400 text-sm">Density Percentage</div>
              <div className="text-3xl font-bold text-white">{mockStats.densityPercentage}%</div>
            </div>
            <div className="relative">
              <svg className="w-8 h-8 transform -rotate-90">
                <circle
                  cx="16"
                  cy="16"
                  r="14"
                  stroke="#374151"
                  strokeWidth="4"
                  fill="none"
                />
                <circle
                  cx="16"
                  cy="16"
                  r="14"
                  stroke="#F59E0B"
                  strokeWidth="4"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 14}`}
                  strokeDashoffset={`${2 * Math.PI * 14 * (1 - mockStats.densityPercentage / 100)}`}
                  className="transition-all duration-500"
                />
              </svg>
            </div>
          </div>
          <div className="mt-4 flex items-center space-x-2">
            <TrendingUp className="h-4 w-4 text-yellow-400" />
            <span className="text-yellow-400 text-sm">Moderate density</span>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-slate-400 text-sm">Entry/Exit Flow</div>
              <div className="text-lg font-bold text-white">
                <span className="text-green-400">+{mockStats.entryRate}</span>
                <span className="text-slate-500 mx-2">/</span>
                <span className="text-red-400">-{mockStats.exitRate}</span>
              </div>
            </div>
            <div className="flex flex-col space-y-1">
              <TrendingUp className="h-4 w-4 text-green-400" />
              <TrendingDown className="h-4 w-4 text-red-400" />
            </div>
          </div>
          <div className="mt-4 text-sm text-slate-400">
            Net flow: +{mockStats.entryRate - mockStats.exitRate} people/min
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-slate-400 text-sm">Avg Response Time</div>
              <div className="text-3xl font-bold text-white">{mockStats.averageResponseTime}m</div>
            </div>
            <Clock className="h-8 w-8 text-green-400" />
          </div>
          <div className="mt-4 flex items-center space-x-2">
            <TrendingDown className="h-4 w-4 text-green-400" />
            <span className="text-green-400 text-sm">-15s improvement</span>
          </div>
        </div>
      </div>

      {/* Camera Status Grid */}
      <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Camera Network Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-300">Network Overview</span>
              <span className="text-green-400 font-medium">
                {mockStats.activeCameras}/{mockStats.totalCameras} Online
              </span>
            </div>
            
            <div className="w-full bg-slate-600 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-400 to-blue-400 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(mockStats.activeCameras / mockStats.totalCameras) * 100}%` }}
              ></div>
            </div>
            
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-400">{mockStats.activeCameras}</div>
                <div className="text-slate-400 text-sm">Online</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-red-400">{mockStats.totalCameras - mockStats.activeCameras}</div>
                <div className="text-slate-400 text-sm">Offline</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">100%</div>
                <div className="text-slate-400 text-sm">Uptime</div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-medium mb-4">Performance Metrics</h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Processing Speed</span>
                <span className="text-green-400 font-medium">30 FPS</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Detection Accuracy</span>
                <span className="text-blue-400 font-medium">98.7%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">False Positive Rate</span>
                <span className="text-yellow-400 font-medium">1.3%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">System Load</span>
                <span className="text-green-400 font-medium">67%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hourly Activity Chart */}
      <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">24-Hour Activity Overview</h3>
        <div className="h-64 flex items-end justify-between space-x-2">
          {Array.from({ length: 24 }, (_, i) => {
            const height = Math.random() * 80 + 20;
            const isCurrentHour = i === new Date().getHours();
            return (
              <div key={i} className="flex flex-col items-center space-y-2">
                <div
                  className={`w-8 rounded-t transition-all duration-500 ${
                    isCurrentHour ? 'bg-blue-400' : 'bg-slate-600 hover:bg-blue-400/70'
                  }`}
                  style={{ height: `${height}%` }}
                ></div>
                <div className="text-xs text-slate-400">{i.toString().padStart(2, '0')}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};