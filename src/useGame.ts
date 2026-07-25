import { useState, useEffect } from "react";
import type { Card, Game, GameActions } from "./types";
import {
  startGame,
  hit as hitRequest,
  stand as standRequest,
  doubleDown,
  getBalance,
} from "./requests";
import { CARD_BACK_PATH } from "./constants";

const EMPTY_GAME: Game = {
  playerSum: 0,
  dealerSum: 0,
  playerCards: [],
  dealerCards: [],
  playerBalance: 0,
  bet: 0,
};

export function useGame() {
  const [game, setGame] = useState<Game>(EMPTY_GAME);
  const [result, setResult] = useState<string | null>("-");
  const [betInput, setBetInput] = useState(100);

  const isPlaying = result === null;

  useEffect(() => {
    getBalance().then((data) =>
      setGame((prev) => ({ ...prev, playerBalance: data.balance })),
    );
  }, []);

  const start = async () => {
    if (betInput <= 0) {
      setResult("Bet must be more than 0");
      return;
    }
    if (betInput > game.playerBalance) {
      setResult("Not enough balance for this bet");
      return;
    }

    setResult(null);
    const data = await startGame(betInput);
    setGame({
      playerSum: data.playerSum,
      dealerSum: data.dealerSum,
      playerCards: data.playerCards,
      dealerCards: data.dealerCards.map((card: Card, i: number) =>
      i === 1 ? { ...card, imagePath: CARD_BACK_PATH } : card,
      ),
      playerBalance: data.balance,
      bet: data.bet,
    });
  };

  const hit = async () => {
    const data = await hitRequest();
    setGame((prev) => ({
      ...prev,
      playerSum: data.playerSum,
      playerCards: data.playerCards,
    }));
    if (data.busted) setResult(data.result);
  };

  const stand = async () => {
    const data = await standRequest();
    setGame((prev) => ({
      ...prev,
      playerCards: data.playerCards,
      dealerSum: data.dealerSum,
      dealerCards: data.dealerCards,
      playerBalance: data.balance,
    }));
    setResult(data.result);
  };

  const double = async () => {
    const data = await doubleDown();
    setGame((prev) => ({
      ...prev,
      playerSum: data.playerSum,
      playerCards: data.playerCards,
    }));
    await stand();
  };

  const actions: GameActions = {
    start,
    hit,
    stand,
    double,
    addChip: (value) => setBetInput((prev) => prev + value),
    setBet: setBetInput,
  };

  return { game, result, betInput, isPlaying, actions };
}