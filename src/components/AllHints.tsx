interface AllHintsProps {
  data: any;
  count: number;
  labels: string[];
}

function HintCard({ label, value, visible }: any) {
  if (!visible) return null;
  
  return (
    <div className="bg-slate-900 p-5 rounded-lg border-l-4 border-blue-500 w-full">
      <p className="text-[10px] text-blue-500 uppercase font-bold mb-1">
        {label}
      </p>
      <p className="text-lg font-bold text-white">
        {value || 'N/A'}
      </p>
    </div>
  );
}

export default function AllHints({ data, count, labels }: AllHintsProps) {
  if (!labels || !data) return null;
  
  const values = Object.values(data);

  return (
    <div className="flex flex-col gap-2 w-full max-w-md mb-8">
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