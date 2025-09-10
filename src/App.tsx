import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { LiveFeeds } from './components/LiveFeeds';
import { CrowdHeatmap } from './components/CrowdHeatmap';
import { FacialRecognition } from './components/FacialRecognition';
import { AlertsPanel } from './components/AlertsPanel';
import { Statistics } from './components/Statistics';
import { Settings } from './components/Settings';

function App() {
  const [activeSection, setActiveSection] = useState('live-feeds');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [systemOnline, setSystemOnline] = useState(true);

  useEffect(() => {
    // Simulate system status changes
    const interval = setInterval(() => {
      setSystemOnline(Math.random() > 0.1); // 90% uptime simulation
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'live-feeds': return <LiveFeeds />;
      case 'heatmap': return <CrowdHeatmap />;
      case 'facial-recognition': return <FacialRecognition />;
      case 'alerts': return <AlertsPanel />;
      case 'statistics': return <Statistics />;
      case 'settings': return <Settings />;
      default: return <LiveFeeds />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header systemOnline={systemOnline} />
      
      <div className="flex">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
        
        <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'ml-0' : 'ml-0'}`}>
          <div className="p-6">
            {renderActiveSection()}
          </div>
        </main>
      </div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-500/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
}

export default App;