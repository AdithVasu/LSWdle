export default function AuthButton({ children, loading, type = "submit", onClick, variant = "primary" }: any) {
    const baseClass = "w-full py-4 rounded-xl font-black uppercase italic transition-all active:scale-95 disabled:opacity-50";
    const variants: any = {
      primary: "bg-lsw-blue text-white hover:scale-[1.02] shadow-lg shadow-lsw-blue/20 mt-4",
      outline: "border-2 border-white/10 text-white hover:bg-white/5 text-xs rounded-full px-8 py-3 w-auto mt-0"
    };
  
    return (
      <button type={type} disabled={loading} onClick={onClick} className={`${baseClass} ${variants[variant]}`}>
        {loading ? 'Processing...' : children}
      </button>
    );
  }