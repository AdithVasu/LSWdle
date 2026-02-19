export default function AuthButton({ children, loading, type = "submit", onClick, variant = "primary" }: any) {
  return (
    <button 
      type={type} 
      disabled={loading} 
      onClick={onClick} 
      className={
        variant === "primary" 
          ? "w-full py-4 mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase rounded-lg disabled:opacity-50" 
          : "px-6 py-2 border border-slate-700 hover:bg-slate-800 text-white text-xs font-bold uppercase rounded-full disabled:opacity-50"
      }
    >
      {children}
    </button>
  );
}