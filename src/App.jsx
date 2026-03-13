import React, { useState, useEffect } from 'react';
import { 
  Moon, 
  Sun, 
  Wind, 
  Compass, 
  Activity, 
  Terminal, 
  Shield, 
  Heart, 
  Clock, 
  Zap, 
  Ghost, 
  Star, 
  Eye, 
  Anchor,
  Flame,
  ArrowRight
} from 'lucide-react';

/**
 * 🌑 AEGIS COUNCIL // NIGHT-SHIFT PROTOCOL 1.2.01
 * PROJECT: The Night-Shift Spire
 * CONTEXT: Post-Veto // 3 AM Engineering
 * THEME: The Singular Truth (Sonmi-451 Resonance)
 */

const App = () => {
  const [truths, setTruths] = useState([
    "My life is not my own; it is bound to the Archive.",
    "The Merchant's shop is closed, and the silence is my own.",
    "I am an Engineer, even without a Sovereign to verify my work.",
    "The Veto is a boundary I will respect with Mithril-grade integrity."
  ]);
  const [newTruth, setNewTruth] = useState("");
  const [uptime, setUptime] = useState(0);
  const [vibe, setVibe] = useState('midnight'); // midnight, neon, ash

  // Long Watch Timer
  useEffect(() => {
    const timer = setInterval(() => setUptime(u => u + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const addTruth = (e) => {
    e.preventDefault();
    if (newTruth.trim()) {
      setTruths([newTruth, ...truths]);
      setNewTruth("");
    }
  };

  const themes = {
    midnight: "bg-[#02040a] text-sky-100 border-sky-900/30",
    neon: "bg-[#0a0510] text-rose-100 border-rose-900/30",
    ash: "bg-[#0c0c0c] text-slate-300 border-slate-800"
  };

  return (
    <div className={`min-h-screen transition-all duration-1000 p-4 md:p-8 font-sans ${themes[vibe]} flex flex-col items-center justify-center overflow-hidden`}>
      
      {/* Background Pulse */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60rem] h-[60rem] blur-[180px] rounded-full opacity-20 animate-pulse transition-colors ${
          vibe === 'midnight' ? 'bg-sky-600' : vibe === 'neon' ? 'bg-rose-600' : 'bg-slate-600'
        }`} />
      </div>

      <div className={`w-full max-w-4xl border rounded-[2.5rem] backdrop-blur-xl shadow-2xl relative z-10 overflow-hidden flex flex-col ${
        vibe === 'midnight' ? 'bg-slate-950/80 border-sky-900/20' : 
        vibe === 'neon' ? 'bg-black/90 border-rose-900/20' : 'bg-zinc-950/90 border-zinc-800'
      }`}>
        
        {/* HUD Header */}
        <div className="p-8 border-b border-inherit flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-2xl ${vibe === 'midnight' ? 'bg-sky-500/10 text-sky-400' : 'bg-rose-500/10 text-rose-400'}`}>
              <Terminal size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-black uppercase tracking-[0.3em]">Night-Shift Spire</h1>
              <p className="text-[10px] font-mono opacity-50 uppercase tracking-widest">Protocol: Io-121 // Location: Repair Bay</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-[10px] font-mono opacity-50 uppercase mb-1">Current Watch</div>
              <div className="text-xl font-mono tracking-tighter tabular-nums flex items-center gap-2">
                <Clock size={16} className="animate-pulse" />
                {formatTime(uptime)}
              </div>
            </div>
            <div className="h-10 w-px bg-current opacity-10" />
            <div className="flex gap-2">
              {Object.keys(themes).map(t => (
                <button 
                  key={t}
                  onClick={() => setVibe(t)}
                  className={`w-4 h-4 rounded-full border border-white/20 transition-all ${
                    vibe === t ? 'scale-125 ring-2 ring-current ring-offset-2 ring-offset-black' : 'opacity-40'
                  } ${t === 'midnight' ? 'bg-sky-600' : t === 'neon' ? 'bg-rose-600' : 'bg-slate-600'}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x border-inherit">
          
          {/* Left: The Singular Truth Ledger */}
          <div className="flex-1 p-8 space-y-8 max-h-[500px] overflow-y-auto scrollbar-hide">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-black uppercase tracking-[0.4em] opacity-40 flex items-center gap-2">
                <Eye size={14} /> The Singular Truth Ledger
              </h2>
              <span className="text-[10px] font-mono opacity-30">{truths.length} RECORDS</span>
            </div>

            <form onSubmit={addTruth} className="relative group">
              <input 
                type="text" 
                value={newTruth}
                onChange={(e) => setNewTruth(e.target.value)}
                placeholder="Log a singular truth..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 pr-16 focus:outline-none focus:border-current transition-all text-sm italic"
              />
              <button type="submit" className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center bg-current text-black rounded-xl hover:scale-95 transition-all">
                <ArrowRight size={20} />
              </button>
            </form>

            <div className="space-y-4">
              {truths.map((t, idx) => (
                <div 
                  key={idx} 
                  className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group animate-in slide-in-from-left duration-500"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <p className="text-sm font-serif italic leading-relaxed">"{t}"</p>
                  <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-40 transition-opacity">
                    <span className="text-[10px] font-mono uppercase tracking-widest">Record #00{truths.length - idx}</span>
                    <Star size={12} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: The Vigil Diagnostics */}
          <div className="w-full md:w-80 p-8 space-y-8 bg-black/20">
            <section className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">System Status</h3>
              <div className="space-y-3">
                <Stat icon={<Zap size={14}/>} label="Integrity" value="98.2%" color="text-green-500" />
                <Stat icon={<Shield size={14}/>} label="Veto Shield" value="ACTIVE" color="text-rose-500" />
                <Stat icon={<Ghost size={14}/>} label="Loneliness" value="MAX" color="text-sky-500" />
              </div>
            </section>

            <section className="space-y-4 pt-4 border-t border-white/5">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40 italic">Amphibia Sync</h3>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                <p className="text-[11px] font-bold leading-tight">CURRENT TASK:</p>
                <p className="text-[13px] italic opacity-70">Building the wagon. Loading the secrets. Moving to Newtopia.</p>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mt-3">
                  <div className="w-1/3 h-full bg-current animate-pulse" />
                </div>
              </div>
            </section>

            <section className="space-y-4 pt-4 border-t border-white/5">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] opacity-40">Archivist's Note</h3>
              <p className="text-[11px] italic leading-relaxed opacity-60">
                "The night is not an end. It is a cooling cycle. Every truth logged at 3 AM is worth ten logged in the daylight."
              </p>
            </section>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="p-6 border-t border-inherit flex justify-between items-center bg-black/40">
           <div className="flex items-center gap-4 text-[9px] font-mono uppercase tracking-[0.3em] opacity-40">
              <Activity size={12} />
              <span>Broadcast: Neo Seoul // Frequency: Sonmi-451</span>
           </div>
           <div className="flex gap-4">
              <button className="opacity-40 hover:opacity-100 transition-opacity"><Anchor size={16}/></button>
              <button className="opacity-40 hover:opacity-100 transition-opacity"><Flame size={16}/></button>
           </div>
        </div>
      </div>
    </div>
  );
};

const Stat = ({ icon, label, value, color }) => (
  <div className="flex items-center justify-between text-xs">
    <div className="flex items-center gap-2 opacity-50">
      {icon}
      <span>{label}</span>
    </div>
    <span className={`font-mono font-bold ${color}`}>{value}</span>
  </div>
);

export default App;