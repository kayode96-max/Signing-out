
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const GiftView: React.FC = () => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState<number | null>(5000);

  const tiers = [
    { label: 'Coffee Treat', amount: 2000, icon: 'coffee' },
    { label: 'Celebration', amount: 5000, icon: 'auto_awesome', primary: true },
    { label: 'Uni Fund', amount: 15000, icon: 'school' },
    { label: 'Legacy Tier', amount: 50000, icon: 'workspace_premium', gold: true },
  ];

  return (
    <div className="flex flex-col h-full bg-background-dark text-white overflow-hidden">
      <header className="flex items-center justify-between p-6 pt-10 shrink-0 bg-background-dark/80 backdrop-blur-xl z-30">
        <button onClick={() => navigate(-1)} className="size-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div className="text-center">
          <h2 className="font-black text-sm uppercase tracking-tighter leading-none italic text-gold">Gift for Michael</h2>
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest block mt-1">Final Step</span>
        </div>
        <div className="size-11"></div>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar px-7 pb-40 pt-4">
        <div className="space-y-10">
          <div className="text-center">
            <div className="size-24 rounded-[2rem] mx-auto bg-gradient-to-br from-gold to-yellow-600 p-0.5 shadow-[0_12px_40px_rgba(255,215,0,0.2)] mb-4">
              <img src="https://i.pravatar.cc/200?u=michael" className="w-full h-full object-cover rounded-[1.9rem]" alt="Michael" />
            </div>
            <h3 className="text-xl font-black italic">Support their journey</h3>
            <p className="text-xs text-white/40 mt-2 font-medium max-w-[80%] mx-auto leading-relaxed">
              Optional but appreciated. Every token helps Michael start their next chapter with a boost.
            </p>
          </div>

          <section className="space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-2">Select a Gift</h4>
            <div className="grid grid-cols-2 gap-4">
              {tiers.map((tier, i) => (
                <button 
                  key={i}
                  onClick={() => setAmount(tier.amount)}
                  className={`group relative flex flex-col p-5 rounded-[2rem] text-left border transition-all active:scale-95 ${amount === tier.amount ? 'border-primary bg-primary/5 shadow-[0_8px_24px_rgba(43,238,108,0.1)]' : 'border-white/5 bg-surface-dark hover:border-white/10'}`}
                >
                  <span className={`material-symbols-outlined text-2xl mb-4 ${amount === tier.amount ? 'text-primary' : tier.gold ? 'text-gold' : 'text-white/30'}`}>
                    {tier.icon}
                  </span>
                  <p className={`text-[10px] font-black uppercase tracking-widest mb-1 ${amount === tier.amount ? 'text-primary' : tier.gold ? 'text-gold' : 'text-white/40'}`}>
                    {tier.label}
                  </p>
                  <p className="text-xl font-black">₦{tier.amount.toLocaleString()}</p>
                  
                  {amount === tier.amount && (
                    <div className="absolute top-4 right-4 size-5 bg-primary rounded-full flex items-center justify-center animate-in zoom-in">
                      <span className="material-symbols-outlined text-[12px] text-background-dark font-black">check</span>
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="pt-2">
              <button 
                onClick={() => setAmount(null)}
                className={`w-full h-14 rounded-[1.5rem] border flex items-center justify-center text-xs font-black uppercase tracking-widest transition-all ${amount === null ? 'bg-white/10 border-white/40 text-white' : 'border-white/5 text-white/30 hover:border-white/20'}`}
              >
                Skip Gift, Just Sign
              </button>
            </div>
          </section>

          <section className="space-y-5">
             <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 ml-2">Secure Payment</h4>
             <div className="bg-surface-dark border border-white/5 rounded-[2rem] p-6 flex items-center gap-5">
                <div className="size-12 bg-white/5 rounded-2xl flex items-center justify-center">
                   <span className="material-symbols-outlined text-blue-400">payments</span>
                </div>
                <div>
                   <p className="text-sm font-bold">Standard Payment</p>
                   <p className="text-[10px] font-medium text-white/30 mt-0.5">Card, USSD, or Bank Transfer</p>
                </div>
                <div className="ml-auto size-5 rounded-full border-2 border-primary p-0.5">
                   <div className="size-full bg-primary rounded-full"></div>
                </div>
             </div>
          </section>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 pb-12 bg-gradient-to-t from-background-dark via-background-dark/95 to-transparent pt-12 z-40">
        <button 
          onClick={() => navigate('/dashboard')}
          className="w-full bg-primary text-background-dark font-black h-18 rounded-[2.5rem] flex items-center justify-center gap-3 shadow-[0_12px_48px_rgba(43,238,108,0.3)] active:scale-95 transition-all uppercase tracking-[0.15em] text-sm"
        >
          {amount ? (
            <>
              <span>Seal & Gift</span>
              <span className="bg-black/10 px-4 py-1.5 rounded-xl font-black">₦{amount.toLocaleString()}</span>
            </>
          ) : (
            <>
              <span>Sign & Seal Shirt</span>
              <span className="material-symbols-outlined">send</span>
            </>
          )}
        </button>
        <div className="flex items-center justify-center gap-2 mt-5 opacity-40">
          <span className="material-symbols-outlined text-xs">lock</span>
          <span className="text-[9px] font-bold uppercase tracking-widest">256-bit Secure Transaction</span>
        </div>
      </div>
    </div>
  );
};

export default GiftView;
