import { useState, useEffect } from 'react';
import { supabase } from './supabase-client';

// Pages
import AuthScreen from './pages/AuthScreen';
import LevelGame from './pages/LevelGame';
import CharacterGame from './pages/CharacterGame';
import VehicleGame from './pages/VehicleGame';

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [currentView, setCurrentView] = useState('hub');
  const [stats, setStats] = useState({ levels: 0, chars: 0, vehicles: 0 });

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchStats(session.user.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        setIsGuest(false);
        fetchStats(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchStats = async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('level_wins, char_wins, vehicle_wins')
      .eq('id', userId)
      .single();

    if (data && !error) {
      setStats({
        levels: data.level_wins,
        chars: data.char_wins,
        vehicles: data.vehicle_wins
      });
    }
  };

  if (!session && !isGuest) {
    return <AuthScreen onGuest={() => setIsGuest(true)} onAuthComplete={() => setIsGuest(false)} />;
  }

  const goToHub = () => {
    if (session) fetchStats(session.user.id);
    setCurrentView('hub');
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white selection:bg-lsw-blue/30">
      {currentView === 'hub' && (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 animate-in fade-in duration-700">
          <div className="mb-12 text-center">
            <h1 className="text-7xl font-black italic tracking-tighter mb-4">
              LSW<span className="text-lsw-blue">DLE</span>
            </h1>
            
            
            <div className="flex gap-3 justify-center">
              {[
                { label: 'Levels', val: stats.levels, color: 'border-lsw-blue text-lsw-blue' },
                { label: 'Chars', val: stats.chars, color: 'border-lsw-yellow text-lsw-yellow' },
                { label: 'Vehicles', val: stats.vehicles, color: 'border-white/40 text-white' }
              ].map((stat) => (
                <div key={stat.label} className={`bg-slate-900/50 border-b-2 ${stat.color} px-5 py-3 rounded-2xl min-w-[90px]`}>
                  <p className="text-[9px] uppercase font-black opacity-50 tracking-widest">{stat.label}</p>
                  <p className="text-2xl font-black italic">{session ? stat.val : '—'}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 w-full max-w-sm">
            <button onClick={() => setCurrentView('level-game')} className="group relative bg-slate-900 border border-white/5 p-6 rounded-2xl overflow-hidden hover:border-lsw-blue/50 transition-all">
              <span className="relative z-10 font-black italic uppercase tracking-tight group-hover:text-lsw-blue transition-colors">Guess The Level</span>
              <div className="absolute inset-0 bg-lsw-blue/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button onClick={() => setCurrentView('character-game')} className="group relative bg-slate-900 border border-white/5 p-6 rounded-2xl overflow-hidden hover:border-lsw-yellow/50 transition-all">
              <span className="relative z-10 font-black italic uppercase tracking-tight group-hover:text-lsw-yellow transition-colors">Guess The Character</span>
              <div className="absolute inset-0 bg-lsw-yellow/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button onClick={() => setCurrentView('vehicle-game')} className="group relative bg-slate-900 border border-white/5 p-6 rounded-2xl overflow-hidden hover:border-white/40 transition-all">
              <span className="relative z-10 font-black italic uppercase tracking-tight transition-colors">Guess The Vehicles</span>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>

          <button 
            onClick={() => { supabase.auth.signOut(); setIsGuest(false); }}
            className="mt-16 text-slate-700 hover:text-red-400 uppercase text-[10px] font-black tracking-[0.2em] transition-all"
          >
            {session ? `Logout: ${session.user.email?.split('@')[0]}` : 'Logout'}
          </button>
        </div>
      )}

      {currentView === 'level-game' && <LevelGame onBack={goToHub} />}
      {currentView === 'character-game' && <CharacterGame onBack={goToHub} />}
      {currentView === 'vehicle-game' && <VehicleGame onBack={goToHub} />}
    </main>
  );
}