export default function GameOverCard({ state, targetName, onRestart }: any) {
  return (
    <div className="text-center bg-slate-900 p-8 rounded-xl border border-slate-700 w-full max-w-md">
      <h2 className={`text-2xl font-bold uppercase mb-2 ${state === 'won' ? 'text-yellow-400' : 'text-red-500'}`}>
        {state === 'won' ? 'MISSION ACCOMPLISHED' : 'MISSION FAILED'}
      </h2>
      
      <p className="text-slate-500 uppercase text-xs font-bold mb-6">
        Target Identified
      </p>

      <div className="bg-slate-950 p-4 rounded-lg mb-8">
        <span className="text-white text-xl font-bold uppercase italic">
          {targetName}
        </span>
      </div>

      <button 
        onClick={onRestart} 
        className="w-full bg-yellow-400 hover:bg-yellow-500 text-black py-4 rounded-lg font-bold uppercase"
      >
        Start New Mission
      </button>
    </div>
  );
}