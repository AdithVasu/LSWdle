interface AllHintsProps {
    data: any;
    count: number;
    labels: string[];
  }
  
  function HintCard({ label, value, visible }: any) {
    if (!visible) return null;
    return (
      <div className="bg-slate-900 p-5 rounded-2xl border-l-8 border-lsw-blue shadow-xl animate-in slide-in-from-left duration-500 w-full">
        <p className="text-[10px] text-lsw-blue uppercase font-black tracking-widest mb-1">{label}</p>
        <p className="text-xl font-bold">{value || 'Searching Databanks...'}</p>
      </div>
    );
  }
  
  export default function AllHints({ data, count, labels }: AllHintsProps) {
    // Safety check: if labels haven't arrived yet, don't crash the app
    if (!labels || !data) return null;
  
    // We convert the data object into an array of values to match the labels by index
    const values = Object.values(data);
  
    return (
      <div className="grid gap-4 w-full max-w-md mb-12">
        {labels.map((label, index) => (
          <HintCard 
            key={index}
            label={label} 
            value={values[index]} 
            visible={index === 0 || count >= index} 
          />
        ))}
      </div>
    );
  }