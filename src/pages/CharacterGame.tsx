import { useState, useEffect } from 'react';
import characterService from '../services/characterService';
import SearchBar from '../components/SearchBar';
import GameHeader from '../components/GameHeader';
import AllHints from '../components/AllHints';
import GameOverCard from '../components/GameOverCard';
import { recordCharWin } from '../utils/gameUtils';

export default function CharacterGame({ onBack }: { onBack: () => void }) {
  const [secret, setSecret] = useState<any>(null);
  const [list, setList] = useState<any[]>([]);
  const [guesses, setGuesses] = useState<any[]>([]);
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing');

  const charLabels = ["Class", "Primary Weapon", "Unlock Type", "Unlock Location", "Special Ability"];

  const startNewGame = async () => {
    setSecret(null); 
    setGuesses([]); 
    setGameState('playing');
    try {
      const [data, searchList] = await Promise.all([
        characterService.getRandomCharacter(), 
        characterService.getSearchList()
      ]);
      setSecret(data); 
      setList(searchList);
    } catch (e) { 
      console.error("Character Load Error:", e); 
    }
  };

  useEffect(() => { startNewGame(); }, []);

  const handleGuess = (item: any) => {
    const nextGuesses = [...guesses, item]; 
    setGuesses(nextGuesses);
    
    if (item.name.toLowerCase() === secret.name.toLowerCase()) {
      setGameState('won');
      recordCharWin();
    } 
    else if (nextGuesses.length >= 5) {
      setGameState('lost');
    }
  };

  const count = gameState === 'won' ? guesses.length - 1 : guesses.length;

  if (!secret) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white font-bold uppercase">
      Identifying Character...
    </div>
  );

  return (
    <div className="flex flex-col items-center p-6 min-h-screen bg-slate-950 text-white">
      <GameHeader onBack={onBack} attempt={guesses.length + 1} />
      
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold uppercase">
          Guess the <span className="text-yellow-400">Character</span>
        </h1>
        <p className="text-xs text-slate-500 uppercase font-bold mt-2">
          Identify the legend of the galaxy
        </p>
      </div>

      {gameState === 'playing' ? (
        <div className="w-full max-w-md flex flex-col items-center">
          <AllHints 
            labels={charLabels} 
            count={count} 
            data={{ 
              a: secret.character_class, 
              b: secret.primary_weapon, 
              c: secret.is_story_unlock ? "Story Character" : "Extra / Purchase", 
              d: secret.unlock_location, 
              e: secret.special_ability 
            }} 
          />
          
          <div className="w-full">
            <SearchBar 
              items={list} 
              onGuess={handleGuess} 
              disabled={false} 
              placeholder="Search Character Name..." 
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