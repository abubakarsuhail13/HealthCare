
import React, { useState } from 'react';
import { analyzeSymptoms } from '../services/geminiService';
import { SymptomAnalysis } from '../types';

const SymptomChecker: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SymptomAnalysis | null>(null);

  const handleCheck = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const analysis = await analyzeSymptoms(input);
      setResult(analysis);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const severityColors = {
    low: 'bg-emerald-100 text-emerald-700',
    moderate: 'bg-amber-100 text-amber-700',
    high: 'bg-orange-100 text-orange-700',
    emergency: 'bg-rose-100 text-rose-700 animate-pulse'
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
            <i className="fa-solid fa-robot text-2xl"></i>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 font-jakarta">AI Symptom Assistant</h2>
            <p className="text-slate-500 text-sm">Describe what you're feeling for an instant analysis.</p>
          </div>
        </div>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Example: I have a mild headache and persistent cough for 2 days..."
          className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-800 transition-all mb-4"
        />

        <div className="flex justify-between items-center">
          <div className="text-xs text-slate-400 max-w-xs italic">
            * This AI tool provides general information and is not a substitute for professional medical advice.
          </div>
          <button
            onClick={handleCheck}
            disabled={loading || !input.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white px-8 py-3 rounded-2xl font-bold transition-all flex items-center space-x-2"
          >
            {loading ? (
              <>
                <i className="fa-solid fa-circle-notch animate-spin"></i>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <i className="fa-solid fa-stethoscope"></i>
                <span>Check Symptoms</span>
              </>
            )}
          </button>
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-bottom-8 duration-700">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm h-fit">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 font-jakarta">Analysis Result</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${severityColors[result.severity]}`}>
                {result.severity} Priority
              </span>
            </div>
            <p className="text-slate-700 mb-6 leading-relaxed">
              {result.recommendation}
            </p>
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-500 uppercase">Possible Conditions</h4>
              <div className="flex flex-wrap gap-2">
                {result.possibleConditions.map((cond, i) => (
                  <span key={i} className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-xl text-sm font-medium">
                    {cond}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 font-jakarta mb-4">Next Steps</h3>
            <div className="space-y-4">
              {result.nextSteps.map((step, i) => (
                <div key={i} className="flex items-start space-x-3 p-3 bg-indigo-50/50 rounded-2xl">
                  <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-xs font-bold shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <span className="text-slate-700 text-sm leading-snug">{step}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center space-x-2 bg-indigo-600 text-white p-3 rounded-xl font-bold text-sm">
                <i className="fa-solid fa-phone"></i>
                <span>Call Doctor</span>
              </button>
              <button className="flex items-center justify-center space-x-2 bg-slate-100 text-slate-700 p-3 rounded-xl font-bold text-sm">
                <i className="fa-solid fa-map"></i>
                <span>Find Near Me</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SymptomChecker;
