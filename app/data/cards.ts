
import { Card } from '../types/game';

export const cardDatabase: Card[] = [
  // Ships
  {
    id: 'ship-001',
    name: 'Star Fighter',
    type: 'ship',
    cost: 2,
    attack: 2,
    health: 1,
    description: 'A nimble fighter craft',
    rarity: 'common',
    image: '🚀',
    abilities: ['Fast Attack']
  },
  {
    id: 'ship-002',
    name: 'Battle Cruiser',
    type: 'ship',
    cost: 5,
    attack: 4,
    health: 6,
    description: 'Heavily armored warship',
    rarity: 'rare',
    image: '🛸',
    abilities: ['Shield']
  },
  {
    id: 'ship-003',
    name: 'Dreadnought',
    type: 'ship',
    cost: 8,
    attack: 7,
    health: 8,
    description: 'Massive capital ship',
    rarity: 'legendary',
    image: '🛰️',
    abilities: ['Command', 'Heavy Armor']
  },
  {
    id: 'ship-004',
    name: 'Scout Ship',
    type: 'ship',
    cost: 1,
    attack: 1,
    health: 1,
    description: 'Quick reconnaissance vessel',
    rarity: 'common',
    image: '🛩️',
    abilities: ['Stealth']
  },
  {
    id: 'ship-005',
    name: 'Carrier',
    type: 'ship',
    cost: 6,
    attack: 2,
    health: 7,
    description: 'Deploys fighter squadrons',
    rarity: 'epic',
    image: '🚁',
    abilities: ['Deploy Fighters']
  },

  // Weapons
  {
    id: 'weapon-001',
    name: 'Plasma Cannon',
    type: 'weapon',
    cost: 3,
    attack: 3,
    health: undefined,
    description: 'Deal 3 damage to any target',
    rarity: 'common',
    image: '💥',
    abilities: ['Direct Damage']
  },
  {
    id: 'weapon-002',
    name: 'Ion Torpedo',
    type: 'weapon',
    cost: 4,
    attack: 5,
    health: undefined,
    description: 'Disable target for 1 turn',
    rarity: 'rare',
    image: '🚀',
    abilities: ['Disable', 'Piercing']
  },
  {
    id: 'weapon-003',
    name: 'Antimatter Bomb',
    type: 'weapon',
    cost: 7,
    attack: 8,
    health: undefined,
    description: 'Destroy all ships with health 3 or less',
    rarity: 'legendary',
    image: '💣',
    abilities: ['Area Effect', 'Destroy']
  },

  // Defense
  {
    id: 'defense-001',
    name: 'Energy Shield',
    type: 'defense',
    cost: 2,
    attack: undefined,
    health: 3,
    description: 'Absorb incoming damage',
    rarity: 'common',
    image: '🛡️',
    abilities: ['Shield']
  },
  {
    id: 'defense-002',
    name: 'Repair Bay',
    type: 'defense',
    cost: 3,
    attack: undefined,
    health: 2,
    description: 'Heal 2 health to all ships',
    rarity: 'rare',
    image: '🔧',
    abilities: ['Heal', 'Support']
  },

  // Spells
  {
    id: 'spell-001',
    name: 'Warp Jump',
    type: 'spell',
    cost: 1,
    attack: undefined,
    health: undefined,
    description: 'Return target ship to hand',
    rarity: 'common',
    image: '✨',
    abilities: ['Teleport']
  },
  {
    id: 'spell-002',
    name: 'Solar Flare',
    type: 'spell',
    cost: 4,
    attack: 4,
    health: undefined,
    description: 'Deal 2 damage to all enemy ships',
    rarity: 'rare',
    image: '☀️',
    abilities: ['Area Damage']
  },
  {
    id: 'spell-003',
    name: 'Black Hole',
    type: 'spell',
    cost: 6,
    attack: undefined,
    health: undefined,
    description: 'Destroy target ship regardless of health',
    rarity: 'epic',
    image: '🕳️',
    abilities: ['Destroy', 'Unstoppable']
  },
  {
    id: 'spell-004',
    name: 'Quantum Boost',
    type: 'spell',
    cost: 2,
    attack: undefined,
    health: undefined,
    description: 'Give all ships +2/+2 this turn',
    rarity: 'rare',
    image: '⚡',
    abilities: ['Boost', 'Temporary']
  }
];

export const starterDeck: Card[] = [
  ...Array(3).fill(cardDatabase[0]), // Star Fighter x3
  ...Array(3).fill(cardDatabase[3]), // Scout Ship x3
  ...Array(2).fill(cardDatabase[1]), // Battle Cruiser x2
  ...Array(2).fill(cardDatabase[5]), // Plasma Cannon x2
  ...Array(2).fill(cardDatabase[8]), // Energy Shield x2
  ...Array(2).fill(cardDatabase[10]), // Warp Jump x2
  ...Array(1).fill(cardDatabase[11]), // Solar Flare x1
];
