import type { Card, Game } from "./types";
import { getImagePath } from "./types";
import { useState, useEffect } from "react";
import { startGame, hit, stand, doubleDown, getBalance } from "./requests";
import "./App.css";

function App() {
  const [result, setResult] = useState<string | null>("-");
  const [game, setGame] = useState<Game>({
    playerSum: 0,
    dealerSum: 0,
    playerCards: [],
    dealerCards: [],
    playerBalanc: 0,
    bet: 0,
  });

  const [betInput, setBetInput] = useState<number>(100);
  const chipValues = [1, 5, 25, 100, 500];
  useEffect(() => {
    const loadBalance = async () => {
      const data = await getBalance();
      setGame((prev) => ({ ...prev, playerBalanc: data.balance }));
    };
    loadBalance();
  }, []);

  const handleStartGame = async () => {
    if (betInput > game.playerBalanc) {
      setResult("Not enough balance for this bet");
      return;
    }
    if (betInput <= 0) {
      setResult("Bet must be more than 0");
      return;
    }
    setResult(null);
    const data = await startGame(betInput);
    const hiddenDealerCards = data.dealerCards.map((card: Card, i: number) =>
      i === 1 ? { ...card, imagePath: "/assets/cards/back.png" } : card,
    );
    setGame({
      playerSum: data.playerSum,
      dealerSum: data.dealerSum,
      playerCards: data.playerCards,
      dealerCards: hiddenDealerCards,
      playerBalanc: data.balance,
      bet: data.bet,
    });
  };

  const handleHit = async () => {
    const data = await hit();
    setGame((prev) => ({
      ...prev,
      playerSum: data.playerSum,
      playerCards: data.playerCards,
    }));
    if (data.busted) {
      setResult(data.result);
    }
  };

  const handleStand = async () => {
    const data = await stand();
    setGame((prev) => ({
      ...prev,
      dealerSum: data.dealerSum,
      playerCards: data.playerCards,
      dealerCards: data.dealerCards,
      playerBalanc: data.balance,
    }));
    setResult(data.result);
  };
  const handleDouble = async () => {
    const data = await doubleDown();
    setGame((prev) => ({
      ...prev,
      playerSum: data.playerSum,
      playerCards: data.playerCards,
    }));
    await handleStand();
  };

  return (
    <div id="table">
      <h1 id="hader">Blackjack</h1>
      <hr></hr>
      <div id="balance-box">${game.playerBalanc}</div>
      <div id="table-outline"></div>

      <div id="dealer-hand">
        {game.dealerCards.map((card: Card, i: number) => (
          <img
            key={i}
            src={getImagePath(card)}
            alt={`${card.value}_of_${card.suit}`}
            className="card-img"
          />
        ))}
      </div>
      <div className="sum" id="Deler-sum">
        {game.dealerSum}
      </div>

      <p>{result}</p>

      <div className="sum" id="Player-sum">
        {game.playerSum}
      </div>
      <div id="player-hand">
        {game.playerCards.map((card: Card, i: number) => (
          <img
            key={i}
            src={getImagePath(card)}
            alt={`${card.value}_of _${card.suit}`}
            className="card-img"
          />
        ))}
      </div>

      <div id="controls-bar">
        <div id="chips-row">
          {chipValues.map((value) => (
            <div
              key={value}
              className={`chip chip-${value}`}
              onClick={() => setBetInput((prev) => prev + value)}
            >
              {value}
            </div>
          ))}
        </div>

        <button
          className="control-btn"
          onClick={handleStartGame}
          disabled={result === null}
        >
          Place bet
        </button>
        <button
          className="control-btn"
          onClick={handleHit}
          disabled={result !== null}
        >
          Hit
        </button>
        <button
          className="control-btn"
          onClick={handleStand}
          disabled={result !== null}
        >
          Stand
        </button>
        <button
          className="control-btn"
          onClick={handleDouble}
          disabled={result !== null}
        >
          Double
        </button>

        <div id="bet-input-box">
          ${" "}
          <input
            type="number"
            value={betInput}
            onChange={(e) => setBetInput(Number(e.target.value))}
            min={1}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
