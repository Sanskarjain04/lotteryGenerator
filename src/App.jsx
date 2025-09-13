import { useState } from 'react'
import './App.css'

function App() {
  const [container1, setContainer1] = useState(1);
  const [container2, setContainer2] = useState(2);
  const [container3, setContainer3] = useState(3);
  const [isSpinning, setIsSpinning] = useState(false);
  const [gameResult, setGameResult] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [wins, setWins] = useState(0);

  const symbols = ['😊', '😂', '😒', '😉', '😁', '😆'];

  const generateRandomSymbol = () => {
    return symbols[Math.floor(Math.random() * symbols.length)];
  };

  const startLottery = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setGameResult(null);
    setAttempts(prev => prev + 1);
    let spinCount = 0;
    const maxSpins = 20;

    const spinInterval = setInterval(() => {
      setContainer1(generateRandomSymbol());
      setContainer2(generateRandomSymbol());
      setContainer3(generateRandomSymbol());

      spinCount++;

      if (spinCount >= maxSpins) {
        clearInterval(spinInterval);

        const final1 = generateRandomSymbol();
        const final2 = generateRandomSymbol();
        const final3 = generateRandomSymbol();

        setContainer1(final1);
        setContainer2(final2);
        setContainer3(final3);

        setTimeout(() => {
          if (final1 === final2 && final2 === final3) {
            setGameResult('win');
            setWins(prev => prev + 1);
          } else {
            setGameResult('lose');
          }
          setIsSpinning(false);
        }, 500);
      }
    }, 100);
  };

  const resetGame = () => {
    setContainer1(symbols[0]);
    setContainer2(symbols[1]);
    setContainer3(symbols[2]);
    setGameResult(null);
    setAttempts(0);
    setWins(0);
    setIsSpinning(false);
  };

  return (
    <>
      <div className=" flex flex-col gap-3">
      <div className=" flex flex-col">
        <h1>Lucky Lottery</h1>
        <p>Match all three symbols to win!</p>
      </div>

      <div className=" flex flex-col">
        <div className="containers">
          <div className={`container ${isSpinning ? 'spinning' : ''}`}>
            <div className="symbol">{container1}</div>
          </div>
          <div className={`container ${isSpinning ? 'spinning' : ''}`}>
            <div className="symbol">{container2}</div>
          </div>
          <div className={`container ${isSpinning ? 'spinning' : ''}`}>
            <div className="symbol">{container3}</div>
          </div>
        </div>

        <div className="controls">
          <button 
            className={`spin-button ${isSpinning ? 'spinning' : ''}`}
            onClick={startLottery}
            disabled={isSpinning}
          >
            {isSpinning ? 'spinning...' : 'spin'}
          </button>

          <button 
            className="reset-button"
            onClick={resetGame}
            disabled={isSpinning}
          >
            reset
          </button>
        </div>

        {gameResult && (
          <div className={`result ${gameResult}`}>
            {gameResult === 'win' ? (
              <div className="win-message">
                <h2>congratulations</h2>
                <p>You won the lottery!</p>
              </div>
            ) : (
              <div className="flex flex-col">
                <h2>Try Again!</h2>
                <p>Better luck next time!</p>
              </div>
            )}
          </div>
        )}

        <div className="stats">
          <div>
            <span>Attempts:</span>
            <span>{attempts}</span>
          </div>
          <div className="stat">
            <span>Wins:</span>
            <span>{wins}</span>
          </div>
        </div>
      </div>

      <div className=" flex flex-col">
        <div>
          <h3>Symbols:</h3>
          <div>
            {symbols.map((symbol, index) => (
              <span key={index} className="legend-symbol">{symbol}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default App