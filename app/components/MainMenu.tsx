
'use client';

import { useMiniKit, useAddFrame, usePrimaryButton } from '@coinbase/onchainkit/minikit';
import { useEffect, useState, useCallback } from 'react';

interface MainMenuProps {
  onNavigate: (screen: 'collection' | 'deck-builder' | 'battle') => void;
}

export function MainMenu({ onNavigate }: MainMenuProps) {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [selectedMode, setSelectedMode] = useState<'collection' | 'deck-builder' | 'battle'>('battle');
  const addFrame = useAddFrame();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const result = await addFrame();
    if (result) {
      console.log('Frame added:', result.url, result.token);
    }
  }, [addFrame]);

  usePrimaryButton(
    { text: selectedMode === 'battle' ? 'START BATTLE' : selectedMode === 'collection' ? 'VIEW COLLECTION' : 'BUILD DECK' },
    () => {
      onNavigate(selectedMode);
    }
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-4">
        <div className="text-lg font-bold text-accent">🚀 Space Deck Builder</div>
        {context && !context.client.added && (
          <button
            onClick={handleAddFrame}
            className="btn-primary text-sm"
          >
            SAVE
          </button>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Space Fleet Command
          </h1>
          <p className="text-muted text-lg">
            Build your deck and conquer the galaxy
          </p>
        </div>

        {/* Game Mode Selection */}
        <div className="w-full max-w-md space-y-4">
          <button
            onClick={() => setSelectedMode('battle')}
            className={`w-full p-6 rounded-card border-2 transition-all ${
              selectedMode === 'battle' 
                ? 'border-accent bg-accent/10 shadow-glow' 
                : 'border-border bg-surface hover:border-accent/50'
            }`}
          >
            <div className="text-4xl mb-2">⚔️</div>
            <div className="font-bold text-lg">Battle Mode</div>
            <div className="text-sm text-muted">Fight against AI opponents</div>
          </button>

          <button
            onClick={() => setSelectedMode('collection')}
            className={`w-full p-6 rounded-card border-2 transition-all ${
              selectedMode === 'collection' 
                ? 'border-accent bg-accent/10 shadow-glow' 
                : 'border-border bg-surface hover:border-accent/50'
            }`}
          >
            <div className="text-4xl mb-2">📚</div>
            <div className="font-bold text-lg">Collection</div>
            <div className="text-sm text-muted">View all your cards</div>
          </button>

          <button
            onClick={() => setSelectedMode('deck-builder')}
            className={`w-full p-6 rounded-card border-2 transition-all ${
              selectedMode === 'deck-builder' 
                ? 'border-accent bg-accent/10 shadow-glow' 
                : 'border-border bg-surface hover:border-accent/50'
            }`}
          >
            <div className="text-4xl mb-2">🔧</div>
            <div className="font-bold text-lg">Deck Builder</div>
            <div className="text-sm text-muted">Create custom decks</div>
          </button>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-3 gap-4 w-full max-w-md">
          <div className="text-center p-4 bg-surface rounded-card">
            <div className="text-2xl font-bold text-primary">15</div>
            <div className="text-sm text-muted">Cards</div>
          </div>
          <div className="text-center p-4 bg-surface rounded-card">
            <div className="text-2xl font-bold text-secondary">3</div>
            <div className="text-sm text-muted">Decks</div>
          </div>
          <div className="text-center p-4 bg-surface rounded-card">
            <div className="text-2xl font-bold text-energy">12</div>
            <div className="text-sm text-muted">Wins</div>
          </div>
        </div>
      </div>
    </div>
  );
}
