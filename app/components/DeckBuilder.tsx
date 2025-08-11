
'use client';

import { Card, Deck } from '../types/game';
import { GameCard } from './GameCard';
import { useState } from 'react';

interface DeckBuilderProps {
  cards: Card[];
  decks: Deck[];
  onBack: () => void;
  onCreateDeck: (name: string, cards: Card[]) => void;
  onActivateDeck: (deckId: string) => void;
}

export function DeckBuilder({ cards, decks, onBack, onCreateDeck, onActivateDeck }: DeckBuilderProps) {
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(decks.find(d => d.isActive) || null);
  const [deckCards, setDeckCards] = useState<Card[]>(selectedDeck?.cards || []);
  const [deckName, setDeckName] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);

  const addCardToDeck = (card: Card) => {
    if (deckCards.length < 15) {
      setDeckCards(prev => [...prev, card]);
    }
  };

  const removeCardFromDeck = (index: number) => {
    setDeckCards(prev => prev.filter((_, i) => i !== index));
  };

  const saveDeck = () => {
    if (deckName && deckCards.length >= 10) {
      onCreateDeck(deckName, deckCards);
      setDeckName('');
      setDeckCards([]);
      setShowCreateForm(false);
    }
  };

  const loadDeck = (deck: Deck) => {
    setSelectedDeck(deck);
    setDeckCards([...deck.cards]);
    setShowCreateForm(false);
  };

  const getCardCount = (cardId: string) => {
    return deckCards.filter(card => card.id === cardId).length;
  };

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={onBack} className="btn-secondary">
          ← Back
        </button>
        <h1 className="text-2xl font-bold text-accent">Deck Builder</h1>
        <button 
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="btn-primary text-sm"
        >
          New Deck
        </button>
      </div>

      {/* Create Deck Form */}
      {showCreateForm && (
        <div className="mb-6 p-4 bg-surface rounded-card">
          <input
            type="text"
            placeholder="Deck name..."
            value={deckName}
            onChange={(e) => setDeckName(e.target.value)}
            className="w-full p-2 mb-4 bg-card text-text border border-border rounded-button"
          />
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted">
              Cards: {deckCards.length}/15 (Min: 10)
            </span>
            <button 
              onClick={saveDeck}
              disabled={!deckName || deckCards.length < 10}
              className="btn-accent text-sm disabled:opacity-50"
            >
              Save Deck
            </button>
          </div>
        </div>
      )}

      {/* Existing Decks */}
      <div className="mb-6">
        <h2 className="text-lg font-bold mb-3">Your Decks</h2>
        <div className="space-y-2">
          {decks.map(deck => (
            <div 
              key={deck.id}
              className={`p-3 bg-surface rounded-card border-2 cursor-pointer transition-all ${
                selectedDeck?.id === deck.id ? 'border-accent' : 'border-border hover:border-accent/50'
              }`}
              onClick={() => loadDeck(deck)}
            >
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-bold">{deck.name}</div>
                  <div className="text-sm text-muted">{deck.cards.length} cards</div>
                </div>
                <div className="flex gap-2">
                  {deck.isActive && (
                    <span className="text-xs bg-energy text-black px-2 py-1 rounded-button">
                      ACTIVE
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onActivateDeck(deck.id);
                    }}
                    className="btn-primary text-xs"
                  >
                    Use
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Current Deck */}
      {deckCards.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold mb-3">Current Deck ({deckCards.length}/15)</h2>
          <div className="grid grid-cols-3 gap-2">
            {deckCards.map((card, index) => (
              <div key={`deck-${index}`} className="relative">
                <GameCard 
                  card={card}
                  onClick={() => removeCardFromDeck(index)}
                  showCost={true}
                />
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-damage text-white text-xs rounded-full flex items-center justify-center">
                  ×
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Cards */}
      <div>
        <h2 className="text-lg font-bold mb-3">Available Cards</h2>
        <div className="grid grid-cols-2 gap-4">
          {cards.map(card => (
            <div key={card.id} className="relative">
              <GameCard 
                card={card}
                onClick={() => addCardToDeck(card)}
                isPlayable={deckCards.length < 15}
                showCost={true}
              />
              {getCardCount(card.id) > 0 && (
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs rounded-full flex items-center justify-center">
                  {getCardCount(card.id)}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
