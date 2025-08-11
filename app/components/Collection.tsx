
'use client';

import { Card } from '../types/game';
import { GameCard } from './GameCard';
import { useState } from 'react';

interface CollectionProps {
  cards: Card[];
  onBack: () => void;
}

export function Collection({ cards, onBack }: CollectionProps) {
  const [filter, setFilter] = useState<'all' | 'ship' | 'weapon' | 'defense' | 'spell'>('all');
  const [rarityFilter, setRarityFilter] = useState<'all' | 'common' | 'rare' | 'epic' | 'legendary'>('all');

  const filteredCards = cards.filter(card => {
    const typeMatch = filter === 'all' || card.type === filter;
    const rarityMatch = rarityFilter === 'all' || card.rarity === rarityFilter;
    return typeMatch && rarityMatch;
  });

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="btn-secondary">
          ← Back
        </button>
        <h1 className="text-2xl font-bold text-accent">Card Collection</h1>
        <div className="w-16"></div>
      </div>

      {/* Filters */}
      <div className="mb-6 space-y-4">
        {/* Type Filter */}
        <div>
          <p className="text-sm text-muted mb-2">Filter by Type:</p>
          <div className="flex gap-2 overflow-x-auto">
            {['all', 'ship', 'weapon', 'defense', 'spell'].map(type => (
              <button
                key={type}
                onClick={() => setFilter(type as typeof filter)}
                className={`nav-tab whitespace-nowrap ${filter === type ? 'active' : ''}`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Rarity Filter */}
        <div>
          <p className="text-sm text-muted mb-2">Filter by Rarity:</p>
          <div className="flex gap-2 overflow-x-auto">
            {['all', 'common', 'rare', 'epic', 'legendary'].map(rarity => (
              <button
                key={rarity}
                onClick={() => setRarityFilter(rarity as typeof rarityFilter)}
                className={`nav-tab whitespace-nowrap ${rarityFilter === rarity ? 'active' : ''}`}
              >
                {rarity.charAt(0).toUpperCase() + rarity.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-2 gap-4">
        <div className="bg-surface p-4 rounded-card text-center">
          <div className="text-2xl font-bold text-primary">{filteredCards.length}</div>
          <div className="text-sm text-muted">Filtered Cards</div>
        </div>
        <div className="bg-surface p-4 rounded-card text-center">
          <div className="text-2xl font-bold text-secondary">{cards.length}</div>
          <div className="text-sm text-muted">Total Cards</div>
        </div>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredCards.map((card, index) => (
          <div key={`${card.id}-${index}`} className="flex justify-center">
            <GameCard 
              card={card} 
              showCost={true}
              onClick={() => {
                // Could show card details modal here
              }}
            />
          </div>
        ))}
      </div>

      {filteredCards.length === 0 && (
        <div className="text-center text-muted py-12">
          <div className="text-4xl mb-4">🔍</div>
          <p>No cards found with current filters</p>
        </div>
      )}
    </div>
  );
}
