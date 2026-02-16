import { useState } from 'react';

interface SearchItem {
  name: string;
  [key: string]: any; 
}

interface SearchBarProps {
  items: SearchItem[];
  onGuess: (item: SearchItem) => void;
  disabled: boolean; 
  placeholder: string;
}

export default function SearchBar({ items, onGuess, disabled, placeholder }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [filtered, setFiltered] = useState<SearchItem[]>([]);

  const handleInput = (e: any) => {
    const val = e.target.value;
    setQuery(val);
    
    if (val.length > 1) {
      const matches = items.filter(item => 
        item.name.toLowerCase().includes(val.toLowerCase())
      );
      setFiltered(matches);
    } else {
      setFiltered([]);
    }
  };

  return (
    <div className="relative w-full max-w-md mt-8">
      <input
        type="text"
        value={query}
        onChange={handleInput}
        disabled={disabled}
        placeholder={placeholder}
        className="w-full p-4 bg-slate-900 border-2 border-lsw-blue rounded-xl text-white outline-none focus:border-lsw-yellow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      />
      
      {filtered.length > 0 && (
        <div className="absolute w-full mt-2 bg-slate-800 border border-slate-700 rounded-xl overflow-hidden z-50 shadow-2xl max-h-60 overflow-y-auto">
          {filtered.map((item, index) => (
            <button
              key={`${item.name}-${index}`}
              onClick={() => {
                onGuess(item);
                setQuery('');
                setFiltered([]);
              }}
              className="w-full p-3 text-left text-white hover:bg-lsw-blue transition-colors border-b border-slate-700 last:border-0"
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}