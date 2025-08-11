
'use client';

import { Card } from '../types/game';

interface GameCardProps {
  card: Card;
  onClick?: () => void;
  isPlayable?: boolean;
  showCost?: boolean;
}

export function GameCard({ card, onClick, isPlayable = true, showCost = true }: GameCardProps) {
  const getRarityColor = (rarity: Card['rarity']) => {
    switch (rarity) {
      case 'common': return 'border-gray-400';
      case 'rare': return 'border-primary';
      case 'epic': return 'border-accent';
      case 'legendary': return 'border-secondary';
      default: return 'border-border';
    }
  };

  const getTypeColor = (type: Card['type']) => {
    switch (type) {
      case 'ship': return 'text-primary';
      case 'weapon': return 'text-damage';
      case 'defense': return 'text-energy';
      case 'spell': return 'text-accent';
      default: return 'text-text';
    }
  };

  return (
    <div 
      className={`game-card w-32 h-44 relative ${!isPlayable ? 'opacity-50' : ''} ${getRarityColor(card.rarity)}`}
      onClick={isPlayable ? onClick : undefined}
    >
      {/* Cost */}
      {showCost && (
        <div className="absolute -top-2 -left-2 w-6 h-6 bg-surface border border-border rounded-full flex items-center justify-center text-xs font-bold">
          {card.cost}
        </div>
      )}
      
      {/* Card Image */}
      <div className="text-4xl mb-2 text-center">
        {card.image}
      </div>
      
      {/* Card Name */}
      <h3 className="text-sm font-bold text-center mb-1 leading-tight">
        {card.name}
      </h3>
      
      {/* Card Type */}
      <p className={`text-xs text-center mb-2 capitalize ${getTypeColor(card.type)}`}>
        {card.type}
      </p>
      
      {/* Stats */}
      {(card.attack !== undefined || card.health !== undefined) && (
        <div className="flex justify-center gap-1 mb-2">
          {card.attack !== undefined && (
            <span className="damage-badge text-xs">
              ⚔️{card.attack}
            </span>
          )}
          {card.health !== undefined && (
            <span className="health-badge text-xs">
              ❤️{card.health}
            </span>
          )}
        </div>
      )}
      
      {/* Description */}
      <p className="text-xs text-muted text-center leading-tight">
        {card.description}
      </p>
      
      {/* Abilities */}
      {card.abilities && card.abilities.length > 0 && (
        <div className="absolute bottom-1 left-1 right-1">
          <div className="flex flex-wrap gap-1 justify-center">
            {card.abilities.slice(0, 2).map((ability, index) => (
              <span key={index} className="text-xs bg-accent/20 text-accent px-1 rounded">
                {ability}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
