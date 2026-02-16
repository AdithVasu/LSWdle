import { useState, useEffect } from 'react';
import levelService from '../services/levelService';
import SearchBar from '../components/SearchBar';
import GameHeader from '../components/GameHeader';
import AllHints from '../components/AllHints';
import GameOverCard from '../components/GameOverCard';
// New Import
import { recordLevelWin } from '../utils/gameUtils';

export default function LevelGame({ onBack }: { onBack: () => void }) {
  const [secret, setSecret] = useState<any>(null);
  const [list, setList] = useState<any[]>([]);
  const [guesses, setGuesses] = useState<any[]>([]);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');

  const levelLabels = ["Hint 1: Level Type", "Hint 2: Party Size Flow", "Hint 3: Unique Gimmick", "Hint 4: Episode", "Hint 5: Primary Objective"];

  const startNewGame = async () => {
    setSecret(null); 
    setGuesses([]); 
    setGameState('playing');
    try {
      const [data, searchList] = await Promise.all([
        levelService.getRandomLevel(), 
        levelService.getSearchList()
      ]);
      setSecret(data); 
      setList(searchList);
    } catch (e) { 
      console.error("Level Load Error:", e); 
    }
  };

  useEffect(() => { startNewGame(); }, []);

  const handleGuess = (item: any) => {
    const nextGuesses = [...guesses, item]; 
    setGuesses(nextGuesses);
    
    // Check for Victory
    if (item.name.toLowerCase() === secret.name.toLowerCase()) {
      setGameState('won');
      // RECORD WIN: Trigger the database update
      recordLevelWin();
    } 
    // Check for Loss
    else if (nextGuesses.length >= 5) {
      setGameState('lost');
    }
  };

  // Logic for which hint to reveal
  const count = gameState === 'won' ? guesses.length - 1 : guesses.length;

  if (!secret) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white font-black italic uppercase animate-pulse">
      Initialising Mission...
    </div>
  );

  return (
    <div className="flex flex-col items-center p-6 min-h-screen bg-slate-950 text-white selection:bg-lsw-blue">
      <GameHeader onBack={onBack} attempt={guesses.length + 1} />
      
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter">
          Guess the <span className="text-lsw-blue">Level</span>
        </h1>
        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-[0.2em] mt-2">
          Scout the galaxy and identify the location
        </p>
      </div>

      {gameState === 'playing' ? (
        <div className="w-full max-w-md flex flex-col items-center">
          <AllHints 
            labels={levelLabels} 
            count={count} 
            data={{ 
              a: secret.mission_type, 
              b: secret.party_size_flow, 
              c: secret.unique_gimmick, 
              d: secret.episode, 
              e: secret.primary_objective 
            }} 
          />
          
          <div className="w-full">
            <SearchBar 
              items={list} 
              onGuess={handleGuess} 
              disabled={false} 
              placeholder="Search Level Name..." 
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