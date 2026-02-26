import React, { useState, useEffect } from "react";
import "./App.css";

function generateNumber() {
  let digits = [];
  while (digits.length < 4) {
    let randomDigit = Math.floor(Math.random() * 10);
    if (!digits.includes(randomDigit)) {
      digits.push(randomDigit);
    }
  }

  return digits.join("");
}

function calculateSquaresCircles(secret, guess) {
  let squares = 0, circles = 0;

  for (let i = 0; i < 4; i++) {
    if (guess[i] === secret[i]) {
      squares++;
    }
    else if (secret.includes(guess[i])) {
      circles++;
    }
  }

  return { squares, circles };
}

const digitList = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

let displayStyle = 1;

function App() {
  const [secretNumber, setSecretNumber] = useState("");
  const [guessNumber, setGuessNumber] = useState("");
  const [feedback, setFeedback] = useState("");
  const [history, setHistory] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    setSecretNumber(generateNumber());
  }, []);

  function handleGuess() {

    if (guessNumber.length !== 4) {
      setFeedback("Please enter a valid 4-digit number with unique digits.\nNow there are not 4 characters.");
      return;
    }
    for (let i = 0; i < 4; i++) {
      if (!digitList.includes(guessNumber[i])) {
        setFeedback("Please enter a valid 4-digit number with unique digits.\nNow not all characters are digits.");
        return;
      }
    }

    for (let i = 0; i < 4; i++) {
      for (let j = i + 1; j < 4; j++) {
        if (guessNumber[i] === guessNumber[j]) {
          setFeedback("Please enter a valid 4-digit number with unique digits.\nNow some digits are repeated.");
          return;
        }
      }
    }

    setFeedback("");

    const result = calculateSquaresCircles(secretNumber, guessNumber);

    setHistory([...history, { guessNumber, ...result }]);
    setGuessNumber("");

    if (result.squares === 4) {
      setGameOver(true);
    }
  }

  function resetGame() {
    setSecretNumber(generateNumber());
    setHistory([]);
    setGameOver(false);
    setFeedback("");
  }

  function squaresCirclesString(squares, circles) {
    let result = "";

    if(squares === 0 && circles === 0)
    {
      return "X";
    }

    for(let i = 0; i < squares; i++)
    {
      result = result + "■";
    }
    for(let i = 0; i < circles; i++)
    {
      result = result + "●";
    }

    return result;
  }

  return (
    <div className="box">
      <h1>Master Mind</h1>

      {!gameOver ? (
        <>
          <input
            value={guessNumber}
            onChange={(e) => setGuessNumber(e.target.value)}
            maxLength={4}
            placeholder="Enter 4 digits"
          />
          <button onClick={handleGuess}>Guess</button>
          {
            feedback !== "" ? <div className="feedback">{feedback}</div> : <></>
          }
        </>
      ) : (
        <>
          <h2>You Won!</h2>
          <button onClick={resetGame}>Play Again</button>
        </>
      )}

      <div style={{ marginTop: "20px" }}>
        {history.map((item, index) => (
          <div key={index}>
            <span>
              {displayStyle === 0 && (
                <>
                  {item.guessNumber} → &#9632;: {item.squares}, &#11044;: {item.circles}
                </>
              )}

              {displayStyle === 1 && (
                <>
                  {item.guessNumber} → 
                  {squaresCirclesString(item.squares, item.circles)}
                </>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;