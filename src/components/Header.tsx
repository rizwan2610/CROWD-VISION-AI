import React from 'react';
import { Shield, Wifi, WifiOff } from 'lucide-react';

interface HeaderProps {
  systemOnline: boolean;
}

export const Header: React.FC<HeaderProps> = ({ systemOnline }) => {
  return (
    <header className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Shield className="h-8 w-8 text-blue-400" />
          <h1 className="text-2xl font-bold text-white">
            CrowdVision AI
            <span className="text-blue-400 ml-2">– Smart Surveillance</span>
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            {systemOnline ? (
              <>
                <Wifi className="h-5 w-5 text-green-400" />
                <span className="text-green-400 font-medium">System Online</span>
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
              </>
            ) : (
              <>
                <WifiOff className="h-5 w-5 text-red-400" />
                <span className="text-red-400 font-medium">System Offline</span>
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
              </>
            )}
          </div>
          
          <div className="text-slate-300 text-sm">
            Last Updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>
    </header>
  );
};