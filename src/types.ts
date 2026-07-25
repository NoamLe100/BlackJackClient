  export type Suit = 'hearts' | 'diamonds' | 'clubs' | 'spades';
  export type CardValue = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

  export interface Card {
    suit: Suit;
    value: CardValue;
    imagePath: string;
  }

  export type Game = {
  playerSum: number;
  dealerSum: number;
  playerCards: Card[];
  dealerCards: Card[];
  playerBalance: number; // ← היה playerBalanc
  bet: number;
};

export type GameActions = {
  start: () => void;
  hit: () => void;
  stand: () => void;
  double: () => void;
  addChip: (value: number) => void;
  setBet: (value: number) => void;
};

  const valueNameMap: Record<CardValue, string> = {
    'A': 'ace', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6',
    '7': '7', '8': '8', '9': '9', '10': '10',
    'J': 'jack', 'Q': 'queen', 'K': 'king'
  };
  
  export function getImagePath(card: Card): string {
     if (card.imagePath) {
    return card.imagePath;   
     }
    return `/assets/cards/${valueNameMap[card.value]}_of_${card.suit}.png`;
  }
 