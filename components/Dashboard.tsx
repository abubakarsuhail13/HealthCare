
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { VitalRecord } from '../types';

const data: VitalRecord[] = [
  { time: '08:00', heartRate: 72, bloodPressure: 118, steps: 1200 },
  { time: '10:00', heartRate: 85, bloodPressure: 122, steps: 3500 },
  { time: '12:00', heartRate: 78, bloodPressure: 120, steps: 5200 },
  { time: '14:00', heartRate: 92, bloodPressure: 125, steps: 7800 },
  { time: '16:00', heartRate: 88, bloodPressure: 122, steps: 9100 },
  { time: '18:00', heartRate: 74, bloodPressure: 119, steps: 11200 },
  { time: '20:00', heartRate: 70, bloodPressure: 117, steps: 12500 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
        <div className="relative z-10 max-w-lg">
          <h2 className="text-3xl font-extrabold text-slate-900 font-jakarta mb-2">Good morning, Alex</h2>
          <p className="text-slate-500 text-lg mb-6">Your health score is 92/100 today. Keep up the great hydration!</p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-100">
              Schedule Checkup
            </button>
            <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-2.5 rounded-xl font-semibold transition-all">
              View Lab Results
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full hidden lg:block opacity-20 pointer-events-none">
          <i className="fa-solid fa-heart-pulse text-[200px] text-indigo-400 -mr-10 -mt-10 rotate-12"></i>
        </div>
      </div>

      {/* Quick Vitals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Heart Rate', value: '72', unit: 'bpm', icon: 'fa-heart-pulse', color: 'rose', trend: '-2% from avg' },
          { label: 'Blood Pressure', value: '118/76', unit: 'mmHg', icon: 'fa-droplet', color: 'indigo', trend: 'Stable' },
          { label: 'Steps Taken', value: '12,450', unit: 'steps', icon: 'fa-person-walking', color: 'emerald', trend: '+15% target' },
          { label: 'Sleep Quality', value: '8.2', unit: 'hours', icon: 'fa-moon', color: 'purple', trend: 'Rem: 1.5h' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
            <div className={`w-12 h-12 rounded-2xl bg-${item.color}-50 flex items-center justify-center text-${item.color}-600 mb-4 group-hover:scale-110 transition-transform`}>
              <i className={`fa-solid ${item.icon} text-xl`}></i>
            </div>
            <p className="text-slate-500 text-sm font-medium">{item.label}</p>
            <div className="flex items-baseline space-x-1 mt-1">
              <span className="text-2xl font-bold text-slate-900 font-jakarta">{item.value}</span>
              <span className="text-slate-400 text-xs">{item.unit}</span>
            </div>
            <p className="text-slate-400 text-xs mt-3 flex items-center">
              <i className="fa-solid fa-arrow-trend-up mr-1 text-emerald-500"></i>
              {item.trend}
            </p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800 font-jakarta">Heart Rate Activity</h3>
            <select className="bg-slate-50 border-none text-xs font-semibold rounded-lg px-2 py-1 focus:ring-2 focus:ring-indigo-200">
              <option>Last 24 Hours</option>
              <option>Last 7 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                  itemStyle={{fontWeight: 'bold', color: '#4f46e5'}}
                />
                <Area type="monotone" dataKey="heartRate" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorHr)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 font-jakarta mb-6">Today's Schedule</h3>
          <div className="space-y-4">
            {[
              { time: '10:00 AM', event: 'Dr. Sarah Miller', sub: 'Dental Cleaning', type: 'clinic' },
              { time: '02:30 PM', event: 'Yoga Session', sub: 'Personal Health', type: 'wellness' },
              { time: '05:00 PM', event: 'Medication Refill', sub: 'CVS Pharmacy', type: 'task' },
            ].map((ev, i) => (
              <div key={i} className="flex space-x-4 p-3 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer">
                <div className="text-center min-w-[60px]">
                  <p className="text-xs font-bold text-slate-400">{ev.time.split(' ')[1]}</p>
                  <p className="text-sm font-bold text-indigo-600">{ev.time.split(' ')[0]}</p>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-800 text-sm">{ev.event}</p>
                  <p className="text-xs text-slate-500">{ev.sub}</p>
                </div>
                <div className="flex items-center">
                  <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-indigo-500' : 'bg-slate-300'}`}></div>
                </div>
              </div>
            ))}
            <button className="w-full py-3 text-sm font-semibold text-indigo-600 bg-indigo-50 rounded-2xl hover:bg-indigo-100 transition-colors">
              Add New Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
