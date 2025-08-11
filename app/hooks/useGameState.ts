
'use client';

import { useState, useCallback } from 'react';
import { GameState, Card, Deck } from '../types/game';
import { cardDatabase, starterDeck } from '../data/cards';

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>({
    player: {
      id: 'player',
      name: 'Commander',
      health: 30,
      energy: 3,
      hand: [],
      battlefield: [],
      deck: [...starterDeck]
    },
    opponent: {
      id: 'opponent',
      name: 'AI Admiral',
      health: 30,
      energy: 3,
      hand: [],
      battlefield: [],
      deck: [...starterDeck]
    },
    turn: 'player',
    phase: 'main',
    gameStatus: 'menu'
  });

  const [collection, setCollection] = useState<Card[]>([...cardDatabase]);
  const [decks, setDecks] = useState<Deck[]>([
    {
      id: 'starter',
      name: 'Starter Fleet',
      cards: [...starterDeck],
      isActive: true
    }
  ]);

  const setGameStatus = useCallback((status: GameState['gameStatus']) => {
    setGameState(prev => ({ ...prev, gameStatus: status }));
  }, []);

  const drawCard = useCallback((playerId: 'player' | 'opponent') => {
    setGameState(prev => {
      const player = prev[playerId];
      if (player.deck.length === 0) return prev;
      
      const newCard = player.deck[0];
      const newDeck = player.deck.slice(1);
      const newHand = [...player.hand, newCard];
      
      return {
        ...prev,
        [playerId]: {
          ...player,
          hand: newHand,
          deck: newDeck
        }
      };
    });
  }, []);

  const playCard = useCallback((cardId: string, playerId: 'player' | 'opponent') => {
    setGameState(prev => {
      const player = prev[playerId];
      const cardIndex = player.hand.findIndex(card => card.id === cardId);
      
      if (cardIndex === -1) return prev;
      
      const card = player.hand[cardIndex];
      if (card.cost > player.energy) return prev;
      
      const newHand = player.hand.filter((_, index) => index !== cardIndex);
      const newEnergy = player.energy - card.cost;
      let newBattlefield = [...player.battlefield];
      
      if (card.type === 'ship' || card.type === 'defense') {
        newBattlefield.push(card);
      }
      
      return {
        ...prev,
        [playerId]: {
          ...player,
          hand: newHand,
          energy: newEnergy,
          battlefield: newBattlefield
        }
      };
    });
  }, []);

  const endTurn = useCallback(() => {
    setGameState(prev => {
      const nextTurn = prev.turn === 'player' ? 'opponent' : 'player';
      const currentPlayer = prev[nextTurn];
      
      return {
        ...prev,
        turn: nextTurn,
        [nextTurn]: {
          ...currentPlayer,
          energy: Math.min(10, currentPlayer.energy + 1)
        }
      };
    });
  }, []);

  const createDeck = useCallback((name: string, cards: Card[]) => {
    const newDeck: Deck = {
      id: Date.now().toString(),
      name,
      cards,
      isActive: false
    };
    setDecks(prev => [...prev, newDeck]);
  }, []);

  const activateDeck = useCallback((deckId: string) => {
    setDecks(prev => prev.map(deck => ({
      ...deck,
      isActive: deck.id === deckId
    })));
  }, []);

  return {
    gameState,
    collection,
    decks,
    setGameStatus,
    drawCard,
    playCard,
    endTurn,
    createDeck,
    activateDeck
  };
}
