import React, { useState } from 'react';
import { Settings as SettingsIcon, Camera, Bell, Shield, Monitor } from 'lucide-react';

export const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState(true);
  const [autoAlerts, setAutoAlerts] = useState(true);
  const [faceRecognition, setFaceRecognition] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <SettingsIcon className="h-6 w-6 text-blue-400" />
          <span>System Settings</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <Monitor className="h-5 w-5 text-blue-400" />
            <span>General Settings</span>
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Push Notifications</div>
                <div className="text-slate-400 text-sm">Receive instant alerts</div>
              </div>
              <button
                onClick={() => setNotifications(!notifications)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  notifications ? 'bg-blue-600' : 'bg-slate-600'
                }`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  notifications ? 'translate-x-7' : 'translate-x-1'
                }`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Auto Alerts</div>
                <div className="text-slate-400 text-sm">Automatic threat detection</div>
              </div>
              <button
                onClick={() => setAutoAlerts(!autoAlerts)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  autoAlerts ? 'bg-blue-600' : 'bg-slate-600'
                }`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  autoAlerts ? 'translate-x-7' : 'translate-x-1'
                }`}></div>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Facial Recognition</div>
                <div className="text-slate-400 text-sm">Enable face matching</div>
              </div>
              <button
                onClick={() => setFaceRecognition(!faceRecognition)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  faceRecognition ? 'bg-blue-600' : 'bg-slate-600'
                }`}
              >
                <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                  faceRecognition ? 'translate-x-7' : 'translate-x-1'
                }`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <Shield className="h-5 w-5 text-blue-400" />
            <span>Security Configuration</span>
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-white font-medium mb-2">Alert Threshold</label>
              <select className="w-full bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white">
                <option>High Sensitivity</option>
                <option>Medium Sensitivity</option>
                <option>Low Sensitivity</option>
              </select>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Recording Quality</label>
              <select className="w-full bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white">
                <option>4K Ultra HD</option>
                <option>1080p Full HD</option>
                <option>720p HD</option>
              </select>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Data Retention</label>
              <select className="w-full bg-slate-700/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white">
                <option>30 Days</option>
                <option>60 Days</option>
                <option>90 Days</option>
              </select>
            </div>
          </div>
        </div>

        {/* Camera Configuration */}
        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <Camera className="h-5 w-5 text-blue-400" />
            <span>Camera Configuration</span>
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-white font-medium mb-2">Frame Rate</label>
              <input
                type="range"
                min="15"
                max="60"
                defaultValue="30"
                className="w-full accent-blue-400"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>15 FPS</span>
                <span>60 FPS</span>
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Detection Confidence</label>
              <input
                type="range"
                min="50"
                max="95"
                defaultValue="80"
                className="w-full accent-blue-400"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>50%</span>
                <span>95%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <Bell className="h-5 w-5 text-blue-400" />
            <span>Notification Preferences</span>
          </h3>
          
          <div className="space-y-3">
            <label className="flex items-center space-x-3">
              <input type="checkbox" defaultChecked className="rounded bg-slate-700 border-slate-600 text-blue-400 focus:ring-blue-400" />
              <span className="text-slate-300">High priority alerts</span>
            </label>
            
            <label className="flex items-center space-x-3">
              <input type="checkbox" defaultChecked className="rounded bg-slate-700 border-slate-600 text-blue-400 focus:ring-blue-400" />
              <span className="text-slate-300">Crowd density warnings</span>
            </label>
            
            <label className="flex items-center space-x-3">
              <input type="checkbox" className="rounded bg-slate-700 border-slate-600 text-blue-400 focus:ring-blue-400" />
              <span className="text-slate-300">System maintenance alerts</span>
            </label>
            
            <label className="flex items-center space-x-3">
              <input type="checkbox" defaultChecked className="rounded bg-slate-700 border-slate-600 text-blue-400 focus:ring-blue-400" />
              <span className="text-slate-300">Face recognition matches</span>
            </label>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-4">
        <button className="px-6 py-2 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-lg transition-colors">
          Reset to Defaults
        </button>
        <button className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
          Save Changes
        </button>
      </div>
    </div>
  );
};