import { useState } from 'react';
import { supabase } from '../supabase-client';
import AuthInput from '../components/AuthInput';
import AuthButton from '../components/AuthButton';

export default function AuthScreen({ onGuest, onAuthComplete }: any) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error } = isSignUp 
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });

    if (error) { 
      setError(error.message); 
      setLoading(false); 
    } else { 
      onAuthComplete(); 
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 p-6">
      <div className="text-center mb-10">
        <h1 className="text-6xl font-black italic tracking-tighter text-white">LSW<span className="text-lsw-blue">DLE</span></h1>
        <p className="text-slate-500 uppercase font-bold tracking-widest text-[10px] mt-2">Galactic Archive Access</p>
      </div>

      <form onSubmit={handleAuth} className="w-full max-w-sm bg-slate-900/50 p-8 rounded-3xl border border-slate-800 backdrop-blur-sm">
        <h2 className="text-white font-black italic uppercase mb-6">{isSignUp ? 'Sign Up' : 'Log In'}</h2>
        <div className="space-y-3">
          <AuthInput type="email" placeholder="Email" value={email} onChange={(e: any) => setEmail(e.target.value)} />
          <AuthInput type="password" placeholder="Password" value={password} onChange={(e: any) => setPassword(e.target.value)} />
        </div>
        {error && <p className="text-red-500 text-[10px] font-black uppercase mt-4 text-center">{error}</p>}
        <AuthButton loading={loading}>{isSignUp ? 'Sign Up' : 'Log In'}</AuthButton>
        <button type="button" onClick={() => setIsSignUp(!isSignUp)} className="w-full mt-4 text-slate-500 text-[10px] font-black uppercase hover:text-white transition-colors">
          {isSignUp ? 'Already have an account? Login' : 'New? Sign Up'}
        </button>
      </form>

      <div className="mt-12 flex flex-col items-center gap-6">
        <div className="flex items-center w-64 gap-4 opacity-20"><div className="h-[1px] bg-white flex-1"></div><span className="text-white text-[10px] font-black">OR</span><div className="h-[1px] bg-white flex-1"></div></div>
        <AuthButton variant="outline" onClick={onGuest}>Continue as Guest</AuthButton>
      </div>
    </div>
  );
}