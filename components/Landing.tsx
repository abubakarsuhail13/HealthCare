
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Activity, MapPin, Zap, ChevronRight, CheckCircle2 } from 'lucide-react';

interface LandingProps {
  onStart: () => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden selection:bg-indigo-500 selection:text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 blur-[120px] rounded-full"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-8 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Activity className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-extrabold font-jakarta tracking-tighter">NovaCare <span className="text-indigo-500 text-sm align-top ml-1">AI</span></span>
        </div>
        
        <div className="hidden md:flex items-center space-x-10 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#about" className="hover:text-white transition-colors">How it Works</a>
          <a href="#pricing" className="hover:text-white transition-colors">Privacy</a>
        </div>

        <button 
          onClick={onStart}
          className="bg-white text-slate-950 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-indigo-50 transition-all active:scale-95"
        >
          Launch App
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 rounded-full mb-8">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Next Generation Healthcare</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold font-jakarta leading-[1.1] mb-8">
              Healthcare in the <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">AI Era.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-lg">
              Experience the future of USA healthcare. Personalized diagnostics, real-time vital tracking, and instant clinic discovery — all powered by Nova AI.
            </p>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button 
                onClick={onStart}
                className="w-full sm:w-auto px-8 py-4 bg-indigo-600 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center group shadow-xl shadow-indigo-600/20"
              >
                Start Free Checkup
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex items-center space-x-3 text-slate-500">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => <img key={i} src={`https://picsum.photos/seed/${i+10}/40/40`} className="w-8 h-8 rounded-full border-2 border-slate-950" />)}
                </div>
                <span className="text-sm font-medium">Joined by 10k+ users</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-indigo-500/10 blur-[80px] rounded-full"></div>
            <div className="relative glass rounded-[40px] p-8 border border-white/10 shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-400">
                    <Activity />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Health Vitals</p>
                    <p className="text-xl font-bold">Real-time Monitor</p>
                  </div>
                </div>
                <span className="text-emerald-400 text-sm font-bold bg-emerald-400/10 px-3 py-1 rounded-full">Optimal</span>
              </div>
              
              <div className="space-y-6">
                {[
                  { label: 'Heart Rate', val: '72', unit: 'bpm', progress: 70, color: 'indigo' },
                  { label: 'Blood Pressure', val: '118/76', unit: 'mmHg', progress: 45, color: 'purple' },
                  { label: 'Oxygen Level', val: '98', unit: '%', progress: 95, color: 'emerald' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-400">{stat.label}</span>
                      <span className="font-bold">{stat.val}<span className="text-xs text-slate-500 ml-1">{stat.unit}</span></span>
                    </div>
                    <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${stat.progress}%` }}
                        transition={{ duration: 1.5, delay: 0.8 }}
                        className={`h-full bg-${stat.color}-500`}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs text-slate-500">
                  <Shield className="w-3 h-3" />
                  <span>HIPAA Compliant Data Encryption</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Zap className="w-4 h-4" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 bg-slate-900/50">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-jakarta mb-6">Designed for Better Outcomes</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">NovaCare bridges the gap between patient and provider with intelligent tools that save lives and time.</p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              title: "AI Symptom Analysis", 
              desc: "Deep learning models trained on millions of data points to identify potential issues early.",
              icon: <Zap className="w-6 h-6 text-indigo-400" />
            },
            { 
              title: "Instant Provider Search", 
              desc: "Google Maps-backed search for the nearest top-rated urgent care, ERs, and pharmacies.",
              icon: <MapPin className="w-6 h-6 text-purple-400" />
            },
            { 
              title: "Zero-Knowledge Security", 
              desc: "Your medical data is yours. We use end-to-end encryption to keep your records safe.",
              icon: <Shield className="w-6 h-6 text-emerald-400" />
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-[32px] bg-slate-950/50 border border-white/5 hover:border-indigo-500/30 transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto glass rounded-[60px] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-indigo-600/10 blur-[100px] pointer-events-none"></div>
          <h2 className="text-4xl md:text-6xl font-extrabold font-jakarta mb-8 relative z-10">Take control of your <br/> health today.</h2>
          <button 
            onClick={onStart}
            className="relative z-10 px-12 py-5 bg-white text-slate-950 rounded-2xl font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/10"
          >
            Open Nova Dashboard
          </button>
          <div className="mt-10 flex flex-wrap justify-center gap-6 relative z-10">
            {['Free Diagnostic', 'No Credit Card', 'HIPAA Secure'].map(text => (
              <div key={text} className="flex items-center space-x-2 text-slate-400 text-sm">
                <CheckCircle2 className="text-indigo-400 w-5 h-5" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-slate-600 text-sm">
        <p>&copy; 2025 NovaCare AI Systems USA. All Rights Reserved.</p>
        <div className="mt-4 flex justify-center space-x-6">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Medical Disclaimer</a>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
