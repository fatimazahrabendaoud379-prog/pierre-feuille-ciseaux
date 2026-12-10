
import { useState } from "react";
import "./App.css";

const choices = [
  { name: "Pierre", emoji: "✊" },
  { name: "Feuille", emoji: "✋" },
  { name: "Ciseaux", emoji: "✌️" },
];

function App() {
  const [player, setPlayer] = useState(null);
  const [computer, setComputer] = useState(null);
  const [result, setResult] = useState("Choisissez votre coup !");
  const [score, setScore] = useState({ player: 0, computer: 0 });

  function play(choice) {
    const random = choices[Math.floor(Math.random() * 3)];
    setPlayer(choice);
    setComputer(random);

    if (choice.name === random.name) {
      setResult("Match nul ! 🤝");
    } else if (
      (choice.name === "Pierre" && random.name === "Ciseaux") ||
      (choice.name === "Feuille" && random.name === "Pierre") ||
      (choice.name === "Ciseaux" && random.name === "Feuille")
    ) {
      setResult("Bravo ! Vous avez gagné 🎉");
      setScore((s) => ({ ...s, player: s.player + 1 }));
    } else {
      setResult("L'ordinateur a gagné ! 😢");
      setScore((s) => ({ ...s, computer: s.computer + 1 }));
    }
  }

  function reset() {
    setPlayer(null);
    setComputer(null);
    setResult("Choisissez votre coup !");
    setScore({ player: 0, computer: 0 });
  }

  return (
    <main className="game">
      <h1>✊ Pierre - ✋ Feuille - ✌️ Ciseaux</h1>
      <p className="subtitle">Jouez contre l'ordinateur !</p>

      <div className="score">
        <div>
          <h3>Vous</h3>
          <strong>{score.player}</strong>
        </div>
        <div>
          <h3>Ordinateur</h3>
          <strong>{score.computer}</strong>
        </div>
      </div>

      <h2>Choisissez votre coup</h2>

      <div className="choices">
        {choices.map((choice) => (
          <button key={choice.name} onClick={() => play(choice)}>
            <span>{choice.emoji}</span>
            {choice.name}
          </button>
        ))}
      </div>

      <div className="result">
        <p>Votre choix : {player ? player.emoji : "❔"}</p>
        <p>Ordinateur : {computer ? computer.emoji : "❔"}</p>
        <h2>{result}</h2>
      </div>

      <button className="reset" onClick={reset}>
        🔄 Recommencer
      </button>
    </main>
  );
}

export default App;
