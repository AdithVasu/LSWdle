import { useState, useEffect } from 'react';
import vehicleService from '../services/vehicleService';
import SearchBar from '../components/SearchBar';
import GameHeader from '../components/GameHeader';
import AllHints from '../components/AllHints';
import GameOverCard from '../components/GameOverCard';
// New Import
import { recordVehicleWin } from '../utils/gameUtils';

export default function VehicleGame({ onBack }: { onBack: () => void }) {
  const [secret, setSecret] = useState<any>(null);
  const [list, setList] = useState<any[]>([]);
  const [guesses, setGuesses] = useState<any[]>([]);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');

  const vehicleLabels = ["Hint 1: Primary Color", "Hint 2: Pilot Type", "Hint 3: Unlock Level", "Hint 4: Primary Pilot", "Hint 5: Price (Studs)"];

  const startNewGame = async () => {
    setSecret(null); 
    setGuesses([]); 
    setGameState('playing');
    try {
      const [data, searchList] = await Promise.all([
        vehicleService.getRandomVehicle(), 
        vehicleService.getSearchList()
      ]);
      setSecret(data); 
      setList(searchList);
    } catch (e) { 
      console.error("Vehicle Load Error:", e); 
    }
  };

  useEffect(() => { startNewGame(); }, []);

  const handleGuess = (item: any) => {
    const nextGuesses = [...guesses, item]; 
    setGuesses(nextGuesses);
    
    // Check for Victory
    if (item.name.toLowerCase() === secret.name.toLowerCase()) {
      setGameState('won');
      // RECORD WIN: Sync the vehicle victory to the archives
      recordVehicleWin();
    } 
    // Check for Loss
    else if (nextGuesses.length >= 5) {
      setGameState('lost');
    }
  };

  const count = gameState === 'won' ? guesses.length - 1 : guesses.length;

  if (!secret) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white font-black italic uppercase animate-pulse">
      Scanning Hangar...
    </div>
  );

  return (
    <div className="flex flex-col items-center p-6 min-h-screen bg-slate-950 text-white selection:bg-white selection:text-black">
      
      <GameHeader onBack={onBack} attempt={guesses.length + 1} />
      
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter">
          Guess the <span className="text-slate-400">Vehicle</span>
        </h1>
        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mt-2">
          Identify the fleet of the republic and empire
        </p>
      </div>

      {gameState === 'playing' ? (
        <div className="w-full max-w-md flex flex-col items-center">
          <AllHints 
            labels={vehicleLabels} 
            count={count} 
            data={{ 
              a: secret.primary_color, 
              b: secret.pilot_type, 
              c: secret.unlock_level, 
              d: secret.primary_pilot, 
              e: secret.price_studs 
            }} 
          />
          
          <div className="w-full">
            <SearchBar 
              items={list} 
              onGuess={handleGuess} 
              disabled={false} 
              placeholder="Search Vehicle Name..." 
            />
          </div>

          {guesses.length > 0 && (
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {guesses.map((g, i) => (
                <span key={i} className="text-[10px] bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-slate-400 font-bold uppercase">
                  {g.name}
                </span>
              ))}
            </div>
          )}
        </div>
      ) : ( 
        <GameOverCard 
          state={gameState} 
          targetName={secret.name} 
          onRestart={startNewGame} 
        /> 
      )}
    </div>
  );
}