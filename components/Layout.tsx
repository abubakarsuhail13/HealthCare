
import React from 'react';
import { AppView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView }) => {
  const navItems = [
    { id: AppView.DASHBOARD, icon: 'fa-chart-pie', label: 'Health Hub' },
    { id: AppView.SYMPTOM_CHECKER, icon: 'fa-stethoscope', label: 'AI Symptom Check' },
    { id: AppView.CLINIC_FINDER, icon: 'fa-map-location-dot', label: 'Find Care' },
    { id: AppView.RECORDS, icon: 'fa-file-medical', label: 'My Records' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 shadow-sm z-20">
        <div className="p-6 flex items-center space-x-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <i className="fa-solid fa-house-medical text-xl"></i>
          </div>
          <span className="text-xl font-extrabold font-jakarta tracking-tight text-slate-800">Nova<span className="text-indigo-600">Care</span></span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeView === item.id 
                  ? 'bg-indigo-50 text-indigo-600 font-semibold shadow-sm border border-indigo-100' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <i className={`fa-solid ${item.icon} text-lg`}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 text-white shadow-md">
            <p className="text-xs font-medium opacity-80 uppercase tracking-wider mb-1">Premium Care</p>
            <p className="font-semibold text-sm mb-3">Your AI plan is active</p>
            <button className="bg-white/20 hover:bg-white/30 text-xs px-3 py-1.5 rounded-lg transition-colors w-full">
              Manage Billing
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white/70 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-6 z-10">
          <div className="flex items-center space-x-4">
            <button className="md:hidden text-slate-600">
              <i className="fa-solid fa-bars text-xl"></i>
            </button>
            <h1 className="text-xl font-bold text-slate-800 font-jakarta">
              {navItems.find(n => n.id === activeView)?.label || 'Overview'}
            </h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-full text-slate-600 text-sm">
              <i className="fa-solid fa-location-dot text-indigo-500"></i>
              <span>San Francisco, CA</span>
            </div>
            <button className="relative p-2 text-slate-500 hover:text-indigo-600 transition-colors">
              <i className="fa-solid fa-bell text-xl"></i>
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
              <img src="https://picsum.photos/seed/doctor/100/100" alt="Avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </main>
      </div>

      {/* Floating Action Button (Mobile Only) */}
      <button className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center z-50">
        <i className="fa-solid fa-plus text-xl"></i>
      </button>
    </div>
  );
};

export default Layout;
