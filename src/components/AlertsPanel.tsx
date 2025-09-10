import React from 'react';
import { AlertTriangle, Clock, MapPin, CheckCircle, X } from 'lucide-react';
import { mockAlerts } from '../data/mockData';

export const AlertsPanel: React.FC = () => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500/50 bg-red-500/10';
      case 'medium': return 'border-yellow-500/50 bg-yellow-500/10';
      case 'low': return 'border-green-500/50 bg-green-500/10';
      default: return 'border-slate-500/50 bg-slate-500/10';
    }
  };

  const getAlertIcon = (type: string) => {
    const iconClass = "h-5 w-5";
    switch (type) {
      case 'stampede': return <AlertTriangle className={`${iconClass} text-red-400`} />;
      case 'medical': return <AlertTriangle className={`${iconClass} text-red-400`} />;
      case 'security': return <AlertTriangle className={`${iconClass} text-yellow-400`} />;
      case 'overcrowding': return <AlertTriangle className={`${iconClass} text-orange-400`} />;
      default: return <AlertTriangle className={`${iconClass} text-slate-400`} />;
    }
  };

  const activeAlerts = mockAlerts.filter(alert => !alert.resolved);
  const resolvedAlerts = mockAlerts.filter(alert => alert.resolved);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white flex items-center space-x-2">
          <AlertTriangle className="h-6 w-6 text-blue-400" />
          <span>Alerts & Notifications</span>
        </h2>
        
        <div className="flex items-center space-x-2">
          <div className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm font-medium">
            {activeAlerts.length} Active Alerts
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Active Alerts */}
        <div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
              <span>Active Alerts</span>
            </h3>
            
            <div className="space-y-4">
              {activeAlerts.map((alert) => (
                <div key={alert.id} className={`p-4 rounded-lg border ${getPriorityColor(alert.priority)} transition-all hover:scale-[1.02]`}>
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      {getAlertIcon(alert.type)}
                      <div className="flex-1">
                        <div className="text-white font-medium">{alert.message}</div>
                        <div className="flex items-center space-x-4 mt-2 text-sm text-slate-400">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3" />
                            <span>{alert.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{alert.timestamp.toLocaleTimeString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        alert.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                        alert.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {alert.priority.toUpperCase()}
                      </span>
                      <button className="p-1 hover:bg-slate-600/50 rounded transition-colors">
                        <CheckCircle className="h-4 w-4 text-slate-400 hover:text-green-400" />
                      </button>
                      <button className="p-1 hover:bg-slate-600/50 rounded transition-colors">
                        <X className="h-4 w-4 text-slate-400 hover:text-red-400" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Alert Statistics & Resolved */}
        <div className="space-y-4">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Alert Statistics</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400">{activeAlerts.length}</div>
                <div className="text-slate-400 text-sm">Active</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-400">{resolvedAlerts.length}</div>
                <div className="text-slate-400 text-sm">Resolved Today</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-300">High Priority</span>
                <span className="text-red-400 font-medium">
                  {activeAlerts.filter(a => a.priority === 'high').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Medium Priority</span>
                <span className="text-yellow-400 font-medium">
                  {activeAlerts.filter(a => a.priority === 'medium').length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-300">Low Priority</span>
                <span className="text-green-400 font-medium">
                  {activeAlerts.filter(a => a.priority === 'low').length}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Resolved</h3>
            <div className="space-y-3">
              {resolvedAlerts.slice(0, 3).map((alert) => (
                <div key={alert.id} className="flex items-center space-x-3 p-3 bg-slate-700/30 rounded-lg">
                  <CheckCircle className="h-4 w-4 text-green-400" />
                  <div className="flex-1">
                    <div className="text-slate-300 text-sm">{alert.message}</div>
                    <div className="text-slate-500 text-xs mt-1">{alert.timestamp.toLocaleTimeString()}</div>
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