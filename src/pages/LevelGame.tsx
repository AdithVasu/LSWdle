import { useState, useEffect } from 'react';
import levelService from '../services/levelService';
import SearchBar from '../components/SearchBar';
import GameHeader from '../components/GameHeader';
import AllHints from '../components/AllHints';
import GameOverCard from '../components/GameOverCard';
import { recordLevelWin } from '../utils/gameUtils';

export default function LevelGame({ onBack }: { onBack: () => void }) {
  const [secret, setSecret] = useState<any>(null);
  const [list, setList] = useState<any[]>([]);
  const [guesses, setGuesses] = useState<any[]>([]);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');

  const levelLabels = ["Level Type", "Party Size", "Unique Gimmick", "Episode", "Primary Objective"];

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
    
    if (item.name.toLowerCase() === secret.name.toLowerCase()) {
      setGameState('won');
      recordLevelWin();
    } 
    else if (nextGuesses.length >= 5) {
      setGameState('lost');
    }
  };

  const count = gameState === 'won' ? guesses.length - 1 : guesses.length;

  if (!secret) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white font-bold uppercase">
      Initialising Mission...
    </div>
  );

  return (
    <div className="flex flex-col items-center p-6 min-h-screen bg-slate-950 text-white">
      <GameHeader onBack={onBack} attempt={guesses.length + 1} />
      
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold uppercase">
          Guess the <span className="text-blue-500">Level</span>
        </h1>
        <p className="text-xs text-slate-500 uppercase font-bold mt-2">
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
                <span key={i} className="text-[10px] bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg text-slate-400 font-bold uppercase">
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