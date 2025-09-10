import React, { useState } from 'react';
import { Users, Search, AlertCircle, Shield, Star } from 'lucide-react';
import { mockFaceMatches } from '../data/mockData';

export const FacialRecognition: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'wanted': return <AlertCircle className="h-4 w-4 text-red-400" />;
      case 'staff': return <Shield className="h-4 w-4 text-blue-400" />;
      case 'vip': return <Star className="h-4 w-4 text-yellow-400" />;
      default: return <Users className="h-4 w-4 text-slate-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'wanted': return 'border-red-500/50 bg-red-500/10';
      case 'staff': return 'border-blue-500/50 bg-blue-500/10';
      case 'vip': return 'border-yellow-500/50 bg-yellow-500/10';
      default: return 'border-slate-500/50 bg-slate-500/10';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <Users className="h-6 w-6 text-blue-400" />
          <span>Facial Recognition</span>
        </h2>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search missing persons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Matches */}
        <div className="lg:col-span-2">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Face Matches</h3>
            <div className="space-y-4">
              {mockFaceMatches.map((match) => (
                <div key={match.id} className={`p-4 rounded-lg border transition-all hover:scale-[1.02] ${getStatusColor(match.status)}`}>
                  <div className="flex items-center space-x-4">
                    <div className="relative">
                      <img
                        src={match.imageUrl}
                        alt={match.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="absolute -top-1 -right-1">
                        {getStatusIcon(match.status)}
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-white font-medium">{match.name}</h4>
                        <div className="text-right">
                          <div className="text-green-400 font-bold">{match.confidence}%</div>
                          <div className="text-xs text-slate-400">confidence</div>
                        </div>
                      </div>
                      
                      <div className="mt-2 flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-4">
                          <span className="text-slate-400">Camera: {match.cameraId.toUpperCase()}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            match.status === 'wanted' ? 'bg-red-500/20 text-red-400' :
                            match.status === 'staff' ? 'bg-blue-500/20 text-blue-400' :
                            match.status === 'vip' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-slate-500/20 text-slate-400'
                          }`}>
                            {match.status.toUpperCase()}
                          </span>
                        </div>
                        <span className="text-slate-400">{match.timestamp.toLocaleTimeString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recognition Stats */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Recognition Stats</h3>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">98.2%</div>
                <div className="text-slate-400 text-sm">Recognition Accuracy</div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-green-400">1,247</div>
                  <div className="text-slate-400 text-xs">Faces Processed</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-yellow-400">23</div>
                  <div className="text-slate-400 text-xs">Active Matches</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Watch List Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4 text-red-400" />
                  <span className="text-slate-300">Wanted Persons</span>
                </div>
                <span className="text-red-400 font-bold">3</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-blue-400" />
                  <span className="text-slate-300">Missing Persons</span>
                </div>
                <span className="text-blue-400 font-bold">7</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-400" />
                  <span className="text-slate-300">VIP Guests</span>
                </div>
                <span className="text-yellow-400 font-bold">12</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Shield className="h-4 w-4 text-green-400" />
                  <span className="text-slate-300">Staff Members</span>
                </div>
                <span className="text-green-400 font-bold">45</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};