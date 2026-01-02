
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SignView: React.FC = () => {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [inkColor, setInkColor] = useState('#2bee6c');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Adjust for high DPI
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, [inkColor]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const pos = getPos(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const pos = getPos(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? (e as React.TouchEvent).touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? (e as React.TouchEvent).touches[0].clientY : (e as React.MouseEvent).clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const dpr = window.devicePixelRatio || 1;
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background-dark text-white overflow-hidden">
      <header className="flex items-center justify-between p-6 pt-10 shrink-0 bg-background-dark/80 backdrop-blur-xl z-30">
        <button onClick={() => navigate(-1)} className="size-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center active:scale-90 transition-transform">
          <span className="material-symbols-outlined text-xl">close</span>
        </button>
        <div className="text-center">
          <h2 className="font-black text-sm uppercase tracking-tighter leading-none italic text-primary">Signing for Michael</h2>
          <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest block mt-1">Leave a Legacy</span>
        </div>
        <div className="size-11"></div>
      </header>

      <main className="flex-1 overflow-y-auto no-scrollbar px-7 pb-32 pt-4">
        <div className="space-y-8">
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black uppercase tracking-widest text-white/80">1. Private Message</h3>
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">{msg.length}/280</span>
            </div>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-transparent rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
              <textarea 
                value={msg}
                onChange={(e) => setMsg(e.target.value.slice(0, 280))}
                placeholder="Write something Michael will cherish..." 
                className="relative w-full bg-surface-dark border border-white/10 rounded-2xl p-5 min-h-[140px] text-sm focus:ring-1 focus:ring-primary/50 placeholder:text-white/20 resize-none outline-none transition-all"
              ></textarea>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black uppercase tracking-widest text-white/80">2. Ink Signature</h3>
              <button onClick={clearCanvas} className="flex items-center gap-1.5 px-3 py-1 rounded-lg hover:bg-white/5 text-white/40 hover:text-red-400 transition-all">
                <span className="material-symbols-outlined text-sm">refresh</span>
                <span className="text-[10px] font-bold uppercase tracking-widest">Reset</span>
              </button>
            </div>

            <div className="relative bg-surface-dark rounded-[2.5rem] overflow-hidden border border-white/10 shadow-inner group p-1">
              <div className="absolute inset-0 canvas-grid opacity-10 pointer-events-none"></div>
              <canvas 
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={() => setIsDrawing(false)}
                onMouseLeave={() => setIsDrawing(false)}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={() => setIsDrawing(false)}
                className="relative z-10 w-full aspect-[5/4] cursor-crosshair touch-none bg-black/10"
              />
              
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 bg-black/80 backdrop-blur-2xl px-5 py-3 rounded-full border border-white/10 z-20 shadow-2xl">
                <div className="flex gap-4">
                  {['#2bee6c', '#FFD700', '#ffffff', '#ff4b4b', '#4db8ff'].map(c => (
                    <button 
                      key={c}
                      onClick={() => setInkColor(c)}
                      className={`size-6 rounded-full transition-all flex items-center justify-center ${inkColor === c ? 'ring-2 ring-white ring-offset-2 ring-offset-black scale-110' : 'opacity-60 hover:opacity-100'}`}
                      style={{ backgroundColor: c }}
                    >
                       {inkColor === c && <div className="size-1.5 rounded-full bg-black/40"></div>}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="p-5 rounded-2xl bg-primary/5 border border-primary/10 flex items-start gap-4">
            <span className="material-symbols-outlined text-primary text-xl mt-0.5">info</span>
            <p className="text-[11px] font-medium text-white/50 leading-relaxed italic">
              Your signature will be placed exactly as drawn. Michael will be notified as soon as you "Seal" it.
            </p>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-6 pb-12 bg-gradient-to-t from-background-dark via-background-dark to-transparent pt-12 z-40">
        <button 
          onClick={() => navigate('/gift')}
          className="w-full bg-primary text-background-dark font-black h-16 rounded-[2rem] flex items-center justify-center gap-3 shadow-[0_12px_40px_rgba(43,238,108,0.25)] active:scale-95 transition-all uppercase tracking-widest text-sm"
        >
          <span className="material-symbols-outlined font-black">lock_open</span>
          Next: Support Michael
        </button>
      </div>
    </div>
  );
};

export default SignView;
