import Dice from "./components/Dice";

import { useState } from "react";
import ReactConfetti from "react-confetti";

export default function App() {
  function generateAllNewDice() {
    const newDice = [];

    for (let i = 0; i < 10; i++) {
      const random = Math.ceil(Math.random() * 6);
      newDice.push({
        key: i,
        value: random,
        isHeld: false,
      });
    }
    return newDice;
  }

  const [dice, setDice] = useState(() => generateAllNewDice());

  const diceElements = dice.map((d) => {
    return (
      <Dice
        key={d.key}
        value={d.value}
        isHeld={d.isHeld}
        id={d.key}
        onClick={handleHold}
      />
    );
  });

  function handleRoll() {
    setDice((prev) =>
      prev.map((item) =>
        !item.isHeld
          ? {
              ...item,
              value: Math.ceil(Math.random() * 6),
            }
          : item,
      ),
    );
  }

  function handleHold(id) {
    setDice((prev) =>
      prev.map((item) => {
        return item.key === id
          ? {
              ...item,
              isHeld: !item.isHeld,
            }
          : item;
      }),
    );
  }

  const gameWon =
    dice.every((d) => d.isHeld) && dice.every((d) => d.value === dice[0].value);

  return (
    <main className="main">
      <div className="text">
        <h1>Tenzies</h1>
        <p>
          Roll until all dice are the same. Click each die to freeze it at its
          current value between rolls.
        </p>
      </div>
      <div className="holder">
        {gameWon ? <ReactConfetti /> : null} {diceElements}
      </div>

      <button
        className="roll-btn"
        onClick={gameWon ? () => setDice(generateAllNewDice) : handleRoll}
      >
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}
