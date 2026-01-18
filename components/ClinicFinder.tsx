
import React, { useState, useEffect } from 'react';
import { getClinicRecommendations } from '../services/geminiService';

const ClinicFinder: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<{ text: string, urls: { title: string, uri: string }[] } | null>(null);
  const [location, setLocation] = useState<{ lat: number, lng: number } | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        (err) => console.error("Location error:", err)
      );
    }
  }, []);

  const findClinics = async (type: string) => {
    if (!location) {
      alert("Please allow location access to find clinics near you.");
      return;
    }
    setLoading(true);
    try {
      const data = await getClinicRecommendations(location.lat, location.lng, type);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-extrabold font-jakarta mb-2">Find Local Care</h2>
          <p className="text-indigo-100 text-lg mb-8">Quickly locate the best hospitals, clinics, and urgent care centers in your area.</p>
          
          <div className="flex flex-wrap gap-4">
            {['Urgent Care', 'Hospitals', 'Pharmacies', 'Pediatricians'].map((type) => (
              <button
                key={type}
                onClick={() => findClinics(type)}
                disabled={loading}
                className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-2xl font-bold transition-all border border-white/20 backdrop-blur-sm"
              >
                {type}
              </button>
            ))}
          </div>
        </div>
        <div className="absolute -bottom-12 -right-12 opacity-10 rotate-12 pointer-events-none">
          <i className="fa-solid fa-map-location text-[300px]"></i>
        </div>
      </div>

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">Scanning local area network...</p>
        </div>
      )}

      {results && !loading && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="font-bold text-slate-800 font-jakarta text-xl mb-4">Recommendations</h3>
              <div className="prose prose-slate max-w-none text-slate-600">
                {results.text.split('\n').map((para, i) => <p key={i} className="mb-4">{para}</p>)}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-slate-800 font-jakarta text-lg px-2">Provider Links</h3>
            {results.urls.map((link, idx) => (
              <a
                key={idx}
                href={link.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-white p-4 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <i className="fa-solid fa-location-dot"></i>
                    </div>
                    <span className="font-bold text-slate-800 line-clamp-1">{link.title}</span>
                  </div>
                  <i className="fa-solid fa-chevron-right text-slate-300 group-hover:text-indigo-600 transition-colors"></i>
                </div>
              </a>
            ))}
            {results.urls.length === 0 && (
              <p className="text-slate-400 text-sm italic px-2">No direct map links found, but search results are listed above.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ClinicFinder;
