export default function AuthInput({ type, placeholder, value, onChange }: any) {
    return (
      <input 
        type={type} 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange} 
        required
        className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl focus:border-lsw-blue outline-none transition-all text-white placeholder:text-slate-600"
      />
    );
  }