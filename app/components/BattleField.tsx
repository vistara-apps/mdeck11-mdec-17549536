
'use client';

import { GameState } from '../types/game';
import { GameCard } from './GameCard';
import { usePrimaryButton } from '@coinbase/onchainkit/minikit';

interface BattleFieldProps {
  gameState: GameState;
  onPlayCard: (cardId: string) => void;
  onEndTurn: () => void;
  onBack: () => void;
}

export function BattleField({ gameState, onPlayCard, onEndTurn, onBack }: BattleFieldProps) {
  const { player, opponent, turn } = gameState;

  usePrimaryButton(
    { text: turn === 'player' ? 'END TURN' : 'AI THINKING...' },
    () => {
      if (turn === 'player') {
        onEndTurn();
      }
    }
  );

  return (
    <div className="min-h-screen p-4 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={onBack} className="btn-secondary text-sm">
          ← Menu
        </button>
        <div className="text-center">
          <div className="text-sm text-muted">Turn: {turn === 'player' ? 'Your' : 'AI'}</div>
          <div className="text-lg font-bold text-accent">Space Battle</div>
        </div>
        <div className="w-16"></div>
      </div>

      {/* Opponent Area */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <div className="text-sm font-bold text-damage">{opponent.name}</div>
          <div className="flex gap-2">
            <span className="health-badge">❤️{opponent.health}</span>
            <span className="energy-badge">⚡{opponent.energy}</span>
          </div>
        </div>
        
        {/* Opponent Battlefield */}
        <div className="min-h-20 bg-surface/50 rounded-card p-2 border border-damage/30">
          <div className="flex gap-2 overflow-x-auto">
            {opponent.battlefield.map((card, index) => (
              <div key={`opp-${index}`} className="flex-shrink-0">
                <GameCard card={card} showCost={false} />
              </div>
            ))}
            {opponent.battlefield.length === 0 && (
              <div className="text-muted text-sm flex items-center justify-center w-full">
                No ships deployed
              </div>
            )}
          </div>
        </div>

        {/* Opponent Hand */}
        <div className="mt-2 text-sm text-muted text-center">
          Hand: {opponent.hand.length} cards
        </div>
      </div>

      {/* Battle Zone */}
      <div className="flex-1 flex items-center justify-center">
        <div className="text-4xl animate-pulse-glow">⚔️</div>
      </div>

      {/* Player Area */}
      <div className="mt-4">
        {/* Player Battlefield */}
        <div className="mb-4">
          <div className="min-h-20 bg-surface/50 rounded-card p-2 border border-primary/30">
            <div className="flex gap-2 overflow-x-auto">
              {player.battlefield.map((card, index) => (
                <div key={`player-${index}`} className="flex-shrink-0">
                  <GameCard card={card} showCost={false} />
                </div>
              ))}
              {player.battlefield.length === 0 && (
                <div className="text-muted text-sm flex items-center justify-center w-full">
                  Deploy your ships
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Player Stats */}
        <div className="flex justify-between items-center mb-2">
          <div className="text-sm font-bold text-primary">{player.name}</div>
          <div className="flex gap-2">
            <span className="health-badge">❤️{player.health}</span>
            <span className="energy-badge">⚡{player.energy}</span>
          </div>
        </div>

        {/* Player Hand */}
        <div className="overflow-x-auto">
          <div className="flex gap-2 pb-2">
            {player.hand.map((card, index) => (
              <div key={`hand-${index}`} className="flex-shrink-0">
                <GameCard 
                  card={card}
                  onClick={() => onPlayCard(card.id)}
                  isPlayable={card.cost <= player.energy && turn === 'player'}
                  showCost={true}
                />
              </div>
            ))}
            {player.hand.length === 0 && (
              <div className="text-muted text-sm flex items-center justify-center w-full py-8">
                No cards in hand
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
