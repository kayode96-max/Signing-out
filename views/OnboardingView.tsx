
import React from 'react';
import { useNavigate } from 'react-router-dom';

const OnboardingView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex flex-col justify-between h-full w-full bg-background-dark">
      <div className="absolute top-0 right-0 w-[80%] h-[50%] bg-[radial-gradient(circle_at_top_right,_rgba(43,238,108,0.12),_transparent_70%)] pointer-events-none z-0" />
      
      <div className="z-10 w-full px-8 pt-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-green-600 flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-black text-2xl font-bold">edit_square</span>
          </div>
          <span className="text-white font-extrabold text-2xl tracking-tight">Signpen</span>
        </div>
        <div className="px-3 py-1 rounded-full border border-primary/20 bg-primary/10 backdrop-blur-sm">
          <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Grad '25</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center z-10 w-full px-8">
        <div className="w-full relative mb-12 group">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-primary via-gold to-primary rounded-[2.2rem] opacity-25 blur-md"></div>
          <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-surface-dark border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop" 
              className="w-full h-full object-cover opacity-80" 
              alt="Graduation Celebration"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent opacity-90"></div>
            <div className="absolute bottom-10 left-8 right-8">
              <h2 className="text-4xl font-extrabold text-white leading-[1.1] mb-4">
                Sign off in <br/>
                <span className="text-primary italic">Perfect Style</span>
              </h2>
              <p className="text-gray-400 text-sm font-medium leading-relaxed max-w-[85%]">
                Your digital celebration shirt. Collect signatures, messages, and tokens of support from friends worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full z-10 px-8 pb-14">
        <div className="flex flex-col gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="group relative flex w-full h-16 items-center justify-center rounded-2xl bg-white text-black hover:bg-gray-100 transition-all shadow-xl active:scale-[0.98]"
          >
            <span className="text-lg font-bold mr-2">Create My Page</span>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
          </button>
          <div className="flex items-center justify-center gap-4 mt-2">
            <span className="text-xs text-gray-500 font-medium">Have a friend's link?</span>
            <button 
              onClick={() => navigate('/canvas')}
              className="text-primary hover:underline text-xs font-bold tracking-wide uppercase"
            >
              Sign a Page
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingView;
