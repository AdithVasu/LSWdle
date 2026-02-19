import { useState, useEffect } from 'react';
import { supabase } from './supabase-client';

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
    <main className="min-h-screen bg-slate-950 text-white">
      {currentView === 'hub' && (
        <div className="flex flex-col items-center justify-center min-h-screen p-6">
          
          <div className="mb-12 text-center">
            <h1 className="text-7xl font-bold mb-4">
              LSW<span className="text-blue-500">DLE</span>
            </h1>
            
            <div className="flex gap-2 justify-center">
              {[
                { label: 'Levels', val: stats.levels, color: 'border-blue-500' },
                { label: 'Chars', val: stats.chars, color: 'border-yellow-400' },
                { label: 'Vehicles', val: stats.vehicles, color: 'border-slate-500' }
              ].map((stat) => (
                <div key={stat.label} className={`bg-slate-900 border-b-4 ${stat.color} px-4 py-2 rounded-lg min-w-[80px]`}>
                  <p className="text-[10px] uppercase font-bold text-slate-500">{stat.label}</p>
                  <p className="text-xl font-bold">{session ? stat.val : '0'}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 w-full max-w-sm">
            <button 
              onClick={() => setCurrentView('level-game')} 
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl font-bold uppercase hover:bg-slate-800 text-blue-500"
            >
              Guess The Level
            </button>
            <button 
              onClick={() => setCurrentView('character-game')} 
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl font-bold uppercase hover:bg-slate-800 text-yellow-400"
            >
              Guess The Character
            </button>
            <button 
              onClick={() => setCurrentView('vehicle-game')} 
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl font-bold uppercase hover:bg-slate-800 text-slate-300"
            >
              Guess The Vehicle
            </button>
          </div>

          <button 
            onClick={() => { supabase.auth.signOut(); setIsGuest(false); }}
            className="mt-16 text-slate-600 hover:text-white uppercase text-xs font-bold"
          >
            {session ? `Sign Out (${session.user.email?.split('@')[0]})` : 'Back to Login'}
          </button>
        </div>
      )}

      {currentView === 'level-game' && <LevelGame onBack={goToHub} />}
      {currentView === 'character-game' && <CharacterGame onBack={goToHub} />}
      {currentView === 'vehicle-game' && <VehicleGame onBack={goToHub} />}
    </main>
  );
}