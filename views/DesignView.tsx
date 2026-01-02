
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DesignView: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'look' | 'info'>('look');

  return (
    <div className="flex flex-col h-full bg-background-dark text-white overflow-hidden">
      <header className="flex items-center justify-between p-6 pt-10 shrink-0 border-b border-white/5">
        <button onClick={() => navigate(-1)} className="size-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-90 transition-transform">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-base font-black uppercase tracking-widest italic text-primary">Customize</h1>
        <button onClick={() => navigate('/canvas')} className="size-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:text-primary transition-colors">
          <span className="material-symbols-outlined">visibility</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar pb-36">
        <div className="px-7 pt-8 pb-10">
          <div className="relative w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl ring-1 ring-white/10 group bg-surface-dark">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
            <div className="absolute inset-0 canvas-grid opacity-20"></div>
            
            <div className="relative h-full flex flex-col items-center justify-center text-center p-8 z-10">
              <div className="size-20 rounded-[1.8rem] bg-gradient-to-tr from-primary to-green-600 p-0.5 shadow-xl mb-4">
                 <img src="https://i.pravatar.cc/200?u=michael" className="w-full h-full object-cover rounded-[1.7rem]" alt="" />
              </div>
              <h2 className="text-2xl font-black italic mb-1">Michael Scott</h2>
              <p className="text-primary font-black uppercase tracking-[0.2em] text-[10px] mb-6">Class of '25 • Signing Out</p>
              <div className="bg-white text-black px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-lg active:scale-95 transition-transform">
                Sign My Shirt
              </div>
            </div>

            <div className="absolute bottom-4 right-6 flex items-center gap-2">
               <span className="size-2 bg-primary rounded-full animate-pulse"></span>
               <span className="text-[9px] font-black uppercase tracking-widest text-white/40">Real-time Preview</span>
            </div>
          </div>
        </div>

        <div className="px-7 mb-10">
          <div className="flex p-1.5 bg-surface-dark rounded-[1.8rem] border border-white/5">
            <button 
              onClick={() => setActiveTab('look')}
              className={`flex-1 py-3 px-4 rounded-[1.4rem] text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'look' ? 'bg-primary text-background-dark shadow-xl' : 'text-white/40'}`}
            >
              Visuals
            </button>
            <button 
              onClick={() => setActiveTab('info')}
              className={`flex-1 py-3 px-4 rounded-[1.4rem] text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'info' ? 'bg-primary text-background-dark shadow-xl' : 'text-white/40'}`}
            >
              Details
            </button>
          </div>
        </div>

        {activeTab === 'look' ? (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-500">
            <div className="px-7">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-5 ml-1">Page Theme</h3>
              <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-7 px-7">
                {[
                  { name: 'Emerald', color: 'bg-primary', active: true },
                  { name: 'Gold Rush', color: 'bg-gold' },
                  { name: 'Midnight', color: 'bg-blue-500' },
                  { name: 'Crimson', color: 'bg-red-500' },
                ].map((theme, i) => (
                  <div key={i} className="flex-none w-24 flex flex-col items-center gap-3 cursor-pointer group">
                    <div className={`aspect-[9/16] w-full rounded-2xl ${theme.color} opacity-40 ring-offset-2 ring-offset-background-dark transition-all group-hover:opacity-80 border border-white/10 ${theme.active ? 'opacity-100 ring-2 ring-primary' : ''}`}></div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">{theme.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-7 pb-10">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-5 ml-1">Accent Colors</h3>
              <div className="flex items-center justify-between bg-surface-dark border border-white/5 p-6 rounded-[2rem]">
                 {['#2bee6c', '#FFD700', '#ff4b4b', '#4db8ff', '#ffffff'].map((c, i) => (
                    <button 
                      key={i} 
                      className={`size-10 rounded-full transition-all flex items-center justify-center ${i === 0 ? 'ring-2 ring-primary ring-offset-4 ring-offset-background-dark' : 'opacity-40 hover:opacity-100'}`}
                      style={{ backgroundColor: c }}
                    >
                       {i === 0 && <span className="material-symbols-outlined text-black text-xs font-black">check</span>}
                    </button>
                 ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="px-7 space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-500">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-2">Display Name</label>
              <input type="text" defaultValue="Michael Scott" className="w-full bg-surface-dark border border-white/10 rounded-2xl p-5 text-sm font-bold focus:ring-1 focus:ring-primary/50 outline-none transition-all" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-2">Headline</label>
              <input type="text" defaultValue="Class of '25 • Signing Out" className="w-full bg-surface-dark border border-white/10 rounded-2xl p-5 text-sm font-bold focus:ring-1 focus:ring-primary/50 outline-none transition-all" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-2">Bio / Instructions</label>
              <textarea defaultValue="Thanks for being part of my journey! Leave a note or signature on my digital shirt before I head off to Uni!" rows={4} className="w-full bg-surface-dark border border-white/10 rounded-2xl p-5 text-sm font-medium leading-relaxed focus:ring-1 focus:ring-primary/50 outline-none transition-all resize-none"></textarea>
            </div>
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-background-dark/95 backdrop-blur-2xl border-t border-white/5 p-6 pb-12 z-50">
        <div className="flex gap-4">
          <button onClick={() => navigate(-1)} className="flex-1 h-16 bg-white/5 border border-white/10 rounded-[1.8rem] text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-colors">
            Discard
          </button>
          <button 
            onClick={() => navigate('/dashboard')}
            className="flex-[2] h-16 bg-primary text-background-dark font-black rounded-[1.8rem] shadow-[0_12px_40px_rgba(43,238,108,0.25)] flex items-center justify-center gap-2 hover:bg-primary/90 transition-all uppercase tracking-widest text-xs"
          >
            Save Changes
            <span className="material-symbols-outlined font-black">check_circle</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DesignView;
