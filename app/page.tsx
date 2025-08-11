
'use client';

import { MainMenu } from './components/MainMenu';
import { Collection } from './components/Collection';
import { DeckBuilder } from './components/DeckBuilder';
import { BattleField } from './components/BattleField';
import { useGameState } from './hooks/useGameState';
import { useEffect } from 'react';

export default function Home() {
  const {
    gameState,
    collection,
    decks,
    setGameStatus,
    drawCard,
    playCard,
    endTurn,
    createDeck,
    activateDeck
  } = useGameState();

  // Initialize player hand
  useEffect(() => {
    if (gameState.gameStatus === 'battle' && gameState.player.hand.length === 0) {
      // Draw initial hand
      for (let i = 0; i < 5; i++) {
        drawCard('player');
        drawCard('opponent');
      }
    }
  }, [gameState.gameStatus, gameState.player.hand.length, drawCard]);

  // AI turn logic
  useEffect(() => {
    if (gameState.turn === 'opponent' && gameState.gameStatus === 'battle') {
      const timer = setTimeout(() => {
        // Simple AI: play first affordable card
        const affordableCard = gameState.opponent.hand.find(
          card => card.cost <= gameState.opponent.energy
        );
        
        if (affordableCard) {
          playCard(affordableCard.id, 'opponent');
        }
        
        // End AI turn
        setTimeout(() => {
          endTurn();
          drawCard('player');
        }, 1000);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [gameState.turn, gameState.gameStatus, gameState.opponent.hand, gameState.opponent.energy, playCard, endTurn, drawCard]);

  const handlePlayCard = (cardId: string) => {
    playCard(cardId, 'player');
  };

  const handleEndTurn = () => {
    endTurn();
    drawCard('opponent');
  };

  const renderScreen = () => {
    switch (gameState.gameStatus) {
      case 'collection':
        return (
          <Collection
            cards={collection}
            onBack={() => setGameStatus('menu')}
          />
        );

      case 'deck-builder':
        return (
          <DeckBuilder
            cards={collection}
            decks={decks}
            onBack={() => setGameStatus('menu')}
            onCreateDeck={createDeck}
            onActivateDeck={activateDeck}
          />
        );

      case 'battle':
        return (
          <BattleField
            gameState={gameState}
            onPlayCard={handlePlayCard}
            onEndTurn={handleEndTurn}
            onBack={() => setGameStatus('menu')}
          />
        );

      default:
        return (
          <MainMenu
            onNavigate={(screen) => setGameStatus(screen)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen">
      {renderScreen()}
    </div>
  );
}
