
import React from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardView: React.FC = () => {
  const navigate = useNavigate();

  const activities = [
    { initials: 'JM', name: 'Jessica M.', msg: 'Omg can\'t believe we\'re done!', time: '2m ago', color: 'bg-emerald-500/20 text-emerald-400', gift: '₦2,500' },
    { initials: 'DK', name: 'David Kim', msg: 'Signed your digital shirt! 🖊️', time: '15m ago', color: 'bg-blue-500/20 text-blue-400' },
    { initials: 'S', name: 'Sarah', msg: 'Have the best summer ever!! ☀️', time: '1h ago', color: 'bg-orange-500/20 text-orange-400', gift: '₦5,000' },
  ];

  return (
    <div className="flex flex-col h-full bg-background-dark text-white overflow-hidden">
      <header className="flex items-center justify-between px-6 py-8 shrink-0">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[#052e16] font-bold text-2xl">account_circle</span>
          </div>
          <div>
            <h1 className="text-xl font-extrabold leading-none">Hi, Michael</h1>
            <p className="text-xs text-primary font-bold mt-1.5 uppercase tracking-widest">Class of 2025</p>
          </div>
        </div>
        <div className="relative">
          <div className="h-10 w-10 rounded-full border-2 border-primary/20 overflow-hidden">
            <img src="https://i.pravatar.cc/100?u=michael" className="w-full h-full object-cover" alt="Profile" />
          </div>
          <div className="absolute -top-1 -right-1 size-3 bg-red-500 border-2 border-background-dark rounded-full"></div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar px-6 pb-28">
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-surface-dark border border-white/5 p-5 rounded-3xl">
            <div className="flex items-center justify-between mb-3">
              <span className="material-symbols-outlined text-primary text-xl">history_edu</span>
              <span className="text-[10px] font-bold text-white/40 uppercase">Total</span>
            </div>
            <span className="block text-3xl font-black">42</span>
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1">Signatures</span>
          </div>
          <div className="bg-surface-dark border border-white/5 p-5 rounded-3xl">
            <div className="flex items-center justify-between mb-3">
              <span className="material-symbols-outlined text-gold text-xl">payments</span>
              <span className="text-[10px] font-bold text-white/40 uppercase">Gifts</span>
            </div>
            <span className="block text-3xl font-black text-gold">₦85k</span>
            <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-1">Support</span>
          </div>
        </div>

        <div className="bg-primary/5 rounded-3xl p-6 border border-primary/20 shadow-2xl relative overflow-hidden mb-8">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full"></div>
          <h3 className="text-lg font-bold mb-1">Your Page is Live</h3>
          <p className="text-white/40 text-xs mb-6">Share this link with your circle to collect signs & support.</p>
          
          <div className="flex items-center gap-2 bg-black/40 p-2 pl-4 rounded-xl border border-white/10 mb-6">
            <span className="flex-1 text-xs text-primary font-mono truncate">signpen.com/u/michael25</span>
            <button className="h-9 px-3 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors text-xs font-bold">
              Copy
            </button>
          </div>

          <button 
            onClick={() => navigate('/canvas')}
            className="w-full bg-primary text-background-dark font-black h-14 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-[0.98] transition-transform"
          >
            <span className="material-symbols-outlined">visibility</span>
            View My Canvas
          </button>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-bold">Recent Feed</h3>
            <button className="text-xs text-white/40 font-bold hover:text-primary transition-colors">See all</button>
          </div>
          <div className="space-y-3">
            {activities.map((activity, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-surface-dark border border-white/5 group hover:border-primary/20 transition-all cursor-pointer">
                <div className={`h-11 w-11 shrink-0 rounded-2xl flex items-center justify-center font-bold text-base ${activity.color}`}>
                  {activity.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-0.5">
                    <p className="text-sm font-bold truncate">{activity.name}</p>
                    <span className="text-[10px] text-white/30 uppercase font-bold">{activity.time}</span>
                  </div>
                  <p className="text-[11px] text-white/60 truncate italic leading-relaxed">"{activity.msg}"</p>
                </div>
                {activity.gift && (
                  <div className="pl-2 border-l border-white/5 flex flex-col items-center">
                    <span className="material-symbols-outlined text-gold text-lg">card_giftcard</span>
                    <span className="text-[10px] font-bold text-gold mt-0.5">{activity.gift}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-background-dark/80 backdrop-blur-2xl border-t border-white/5 pt-3 pb-10 px-6 z-50">
        <div className="flex items-center justify-around">
          <button className="flex flex-col items-center gap-1.5 text-primary">
            <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>home</span>
            <span className="text-[10px] font-bold">Home</span>
          </button>
          <button onClick={() => navigate('/design')} className="flex flex-col items-center gap-1.5 text-white/40">
            <span className="material-symbols-outlined">palette</span>
            <span className="text-[10px] font-bold">Design</span>
          </button>
          <div className="relative -top-7">
            <button className="h-16 w-16 bg-primary rounded-full shadow-[0_8px_20px_rgba(43,238,75,0.4)] flex items-center justify-center text-background-dark active:scale-90 transition-transform">
              <span className="material-symbols-outlined font-black text-4xl">qr_code_2</span>
            </button>
          </div>
          <button onClick={() => navigate('/canvas')} className="flex flex-col items-center gap-1.5 text-white/40">
            <span className="material-symbols-outlined">grid_view</span>
            <span className="text-[10px] font-bold">Canvas</span>
          </button>
          <button className="flex flex-col items-center gap-1.5 text-white/40">
            <span className="material-symbols-outlined">group</span>
            <span className="text-[10px] font-bold">Social</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default DashboardView;
