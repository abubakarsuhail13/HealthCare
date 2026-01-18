
import React, { useState } from 'react';
import { AppView } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import SymptomChecker from './components/SymptomChecker';
import ClinicFinder from './components/ClinicFinder';
import AIChat from './components/AIChat';
import Landing from './components/Landing';

const App: React.FC = () => {
  const [isStarted, setIsStarted] = useState(false);
  const [activeView, setActiveView] = useState<AppView>(AppView.DASHBOARD);

  const renderView = () => {
    switch (activeView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.SYMPTOM_CHECKER:
        return <SymptomChecker />;
      case AppView.CLINIC_FINDER:
        return <ClinicFinder />;
      case AppView.RECORDS:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
            <div className="w-20 h-20 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-400">
              <i className="fa-solid fa-folder-open text-3xl"></i>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 font-jakarta">My Medical Records</h2>
            <p className="text-slate-500 max-w-sm">Secure access to your medical history, imaging results, and laboratory reports is coming soon.</p>
            <button className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-100 mt-4">
              Upload Files
            </button>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  if (!isStarted) {
    return <Landing onStart={() => setIsStarted(true)} />;
  }

  return (
    <Layout activeView={activeView} setActiveView={setActiveView}>
      <div className="animate-in fade-in zoom-in-95 duration-500">
        {renderView()}
      </div>
      <AIChat />
    </Layout>
  );
};

export default App;
