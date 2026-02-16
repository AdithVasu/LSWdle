export const checkGuess = (guessName: string, secretLevel: { name: string; }) => { 

    const isCorrect = guessName.toLowerCase() === secretLevel.name.toLowerCase();
    
    return {
      isCorrect,
      revealData: secretLevel 
    };
  };