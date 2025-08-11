
export interface Card {
  id: string;
  name: string;
  type: 'ship' | 'weapon' | 'defense' | 'spell';
  cost: number;
  attack?: number;
  health?: number;
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  image: string;
  abilities?: string[];
}

export interface Deck {
  id: string;
  name: string;
  cards: Card[];
  isActive: boolean;
}

export interface Player {
  id: string;
  name: string;
  health: number;
  energy: number;
  hand: Card[];
  battlefield: Card[];
  deck: Card[];
}

export interface GameState {
  player: Player;
  opponent: Player;
  turn: 'player' | 'opponent';
  phase: 'draw' | 'main' | 'combat' | 'end';
  gameStatus: 'menu' | 'collection' | 'deck-builder' | 'battle' | 'game-over';
}
