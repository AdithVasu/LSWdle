export default function GameHeader({ onBack, attempt }: { onBack: () => void, attempt: number }) {
    return (
      <div className="w-full max-w-2xl flex justify-between items-center mb-8">
        <button 
          onClick={onBack} 
          className="text-lsw-blue font-black uppercase italic text-sm hover:text-white transition-colors"
        >
          ← Abandon Mission
        </button>
        <div className="bg-slate-900 px-6 py-2 rounded-full border-2 border-slate-800 text-xs font-black uppercase tracking-widest">
          Attempt {attempt} <span className="text-slate-500">/ 5</span>
        </div>
      </div>
    );
  }