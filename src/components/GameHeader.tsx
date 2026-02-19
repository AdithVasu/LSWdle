export default function GameHeader({ onBack, attempt }: { onBack: () => void, attempt: number }) {
  return (
    <div className="w-full max-w-2xl flex justify-between items-center mb-8">
      <button 
        onClick={onBack} 
        className="text-blue-500 font-bold uppercase text-sm hover:text-white"
      >
        ← Abandon Mission
      </button>
      
      <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-800 text-xs font-bold uppercase text-white">
        Attempt {attempt} <span className="text-slate-500">/ 5</span>
      </div>
    </div>
  );
}