export default function GameOverCard({ state, targetName, onRestart }: any) {
    return (
      <div className="text-center bg-slate-900 p-8 rounded-3xl border-4 border-lsw-yellow shadow-2xl animate-in zoom-in duration-300 w-full max-w-md">
        <h2 className={`text-3xl font-black italic mb-2 ${state === 'won' ? 'text-lsw-yellow' : 'text-red-500'}`}>
          {state === 'won' ? 'MISSION ACCOMPLISHED' : 'MISSION FAILED'}
        </h2>
        <p className="text-slate-400 uppercase text-xs font-bold tracking-widest mb-6">Target Level Identified</p>
        <div className="bg-black/30 p-4 rounded-xl mb-8">
          <span className="text-white text-2xl font-black uppercase tracking-tight italic">{targetName}</span>
        </div>
        <button 
          onClick={onRestart} 
          className="w-full bg-lsw-yellow text-black py-4 rounded-xl font-black uppercase italic hover:bg-white transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg"
        >
          Start New Mission
        </button>
      </div>
    );
  }