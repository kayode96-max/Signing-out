
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CanvasView: React.FC = () => {
  const navigate = useNavigate();
  const [activeSig, setActiveSig] = useState<number | null>(null);

  const signatures = [
    { name: 'Sarah Jenkins', date: 'Oct 24', msg: 'Good luck in uni! 🎓 I\'m going to miss our late night study sessions at the library. Don\'t forget to visit! 💚', avatar: 'https://i.pravatar.cc/100?u=sarah', color: 'text-primary', font: 'font-handwriting', top: '25%', left: '20%', rotate: '-rotate-12' },
    { name: 'Tyler', date: 'Oct 22', msg: 'Besties 4eva! You crushed it this year. Can\'t wait for the road trip!', avatar: 'https://i.pravatar.cc/100?u=tyler', color: 'text-gold', font: 'font-salt', top: '45%', left: '60%', rotate: 'rotate-6' },
    { name: 'Alex R.', date: 'Oct 23', msg: 'See ya! It\'s been a wild ride. Keep in touch!', avatar: 'https://i.pravatar.cc/100?u=alex', color: 'text-emerald-300', font: 'font-marker', top: '65%', left: '30%', rotate: '-rotate-3' },
    { name: 'Principal', date: 'Oct 21', msg: 'A remarkable journey, Michael. Wishing you the absolute best.', avatar: 'https://i.pravatar.cc/100?u=dean', color: 'text-white/60', font: 'font-handwriting', top: '20%', left: '55%', rotate: 'rotate-12' },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0a160c] relative overflow-hidden text-white">
      {/* Background elements */}
      <div className="absolute inset-0 canvas-grid opacity-20 z-0"></div>
      <div className="absolute top-1/4 -left-1/4 size-[600px] bg-primary/5 blur-[120px] rounded-full"></div>

      {/* HUD Header */}
      <header className="absolute top-0 left-0 right-0 z-30 p-6 pt-10 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="size-11 rounded-2xl bg-black/40 backdrop-blur-xl flex items-center justify-center border border-white/10 hover:bg-white/20 transition-all active:scale-95 shadow-xl">
          <span className="material-symbols-outlined text-white">arrow_back</span>
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-lg font-black tracking-tighter uppercase italic text-primary">Michael's Shirt</h1>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="size-1.5 rounded-full bg-primary animate-pulse"></span>
            <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">Live Page</span>
          </div>
        </div>
        <button className="size-11 rounded-2xl bg-black/40 backdrop-blur-xl flex items-center justify-center border border-white/10 hover:bg-white/20 transition-all">
          <span className="material-symbols-outlined text-white">share</span>
        </button>
      </header>

      {/* Canvas Interaction Area */}
      <div className="relative flex-1 w-full h-full overflow-hidden">
        {signatures.map((sig, idx) => (
          <div 
            key={idx}
            onClick={() => setActiveSig(idx)}
            className={`absolute ${sig.top} ${sig.left} ${sig.rotate} cursor-pointer transition-all hover:scale-110 active:scale-95 group select-none`}
            style={{ zIndex: activeSig === idx ? 40 : 10 }}
          >
            <p className={`${sig.font} text-4xl sm:text-5xl ${sig.color} drop-shadow-lg opacity-80 group-hover:opacity-100 transition-opacity whitespace-nowrap`}>
              {idx === 2 ? "Alex R." : idx === 1 ? "Tyler" : sig.name.split(' ')[0]}
            </p>
          </div>
        ))}

        {/* Selected Signature Detail Panel */}
        {activeSig !== null && (
          <div className="absolute inset-x-6 bottom-32 z-50 animate-in zoom-in slide-in-from-bottom-10 fade-in duration-300">
            <div className="bg-surface-dark/95 backdrop-blur-2xl border border-primary/20 rounded-[2.5rem] p-7 shadow-[0_32px_64px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-2xl border-2 border-primary/40 p-0.5 bg-black/40 shadow-inner">
                    <img src={signatures[activeSig].avatar} className="w-full h-full rounded-[14px] object-cover" alt="" />
                  </div>
                  <div>
                    <h3 className="font-black text-lg leading-none">{signatures[activeSig].name}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-[10px] font-black text-primary uppercase tracking-widest px-2 py-0.5 rounded-md bg-primary/10 border border-primary/10">{signatures[activeSig].date}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); setActiveSig(null); }}
                  className="size-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              </div>
              <p className="text-sm font-medium text-white/80 leading-relaxed mb-6 italic">
                "{signatures[activeSig].msg}"
              </p>
              <div className="flex gap-3">
                <button className="flex-1 h-12 bg-primary text-background-dark rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">reply</span>
                  Reply
                </button>
                <button className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center group active:scale-90 transition-transform">
                  <span className="material-symbols-outlined text-xl text-primary group-hover:scale-125 transition-transform" style={{fontVariationSettings: "'FILL' 1"}}>favorite</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer HUD */}
      <div className="absolute bottom-10 left-0 right-0 z-40 flex justify-center px-8 pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <div className="flex items-center bg-black/60 backdrop-blur-2xl rounded-[2rem] p-2 border border-white/10 shadow-2xl">
            <button className="size-12 flex items-center justify-center rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-all">
              <span className="material-symbols-outlined">zoom_in</span>
            </button>
            <div className="w-px h-6 bg-white/10 mx-1"></div>
            <button 
              onClick={() => navigate('/design')}
              className="size-12 flex items-center justify-center rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-all"
            >
              <span className="material-symbols-outlined">palette</span>
            </button>
          </div>
          
          <button 
            onClick={() => navigate('/sign')}
            className="h-16 bg-white text-black px-10 rounded-[2rem] flex items-center gap-3 font-black uppercase tracking-widest shadow-2xl hover:scale-[1.03] active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined font-black">edit_note</span>
            Sign
          </button>

          <button 
            onClick={() => navigate('/gift')}
            className="size-16 bg-gold text-black rounded-full flex items-center justify-center shadow-2xl hover:rotate-12 transition-transform active:scale-90"
          >
            <span className="material-symbols-outlined font-black text-3xl">card_giftcard</span>
          </button>
        </div>
      </div>

      {/* Floating Status */}
      <div className="absolute bottom-32 right-8 z-20">
        <div className="bg-primary/20 backdrop-blur-xl px-4 py-2.5 rounded-full border border-primary/30 flex items-center gap-3 shadow-[0_8px_32px_rgba(43,238,108,0.2)]">
          <div className="flex -space-x-2">
            {[1,2,3].map(i => (
              <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="size-5 rounded-full border border-background-dark object-cover" alt="" />
            ))}
          </div>
          <span className="text-[10px] font-black text-primary uppercase tracking-widest">12 active viewers</span>
        </div>
      </div>
    </div>
  );
};

export default CanvasView;
