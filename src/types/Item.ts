export enum DamageType {
  Psychic = 'Psychic',
  Physical = 'Physical',
  Force = 'Force',
  Fire = 'Fire',
  Radiant = 'Radiant',
  Acid = 'Acid',
  Poison = 'Poison',
  Necrotic = 'Necrotic',
  Healing = 'Healing',
  Cold = 'Cold',
  Lightning = 'Lightning',
  Thunder = 'Thunder',
}

enum Rarity {
  'uncommon' = 'uncommon',
  'rare' = 'rare',
  'veryRare' = 'veryRare',
  'legendary' = 'legendary',
  'story' = 'story',
}

export const rarityList = Object.values(Rarity);

export const spellLevelList = ['0', '1', '2', '3', '4', '5', '6'];

interface Effect {
  name: string;
  image?: string;
  type: string;
}

export interface Location {
  act: number;
  name: string;
  location: string;
  area?: string;
}

export interface Item {
  name: string;
  type: string;
  url: string;
  image: string;
  price: number;
  weight: number;
  rarity: string;
  effects: Effect[];
  armorType?: string;
  armorClass?: string;
  location?: Location;
  tier?: string;
}

export interface Armour extends Item {
  armorType: string;
  armorClass: string;
}

export interface Weapon extends Item {
  enchantment: string;
  damage: string[];
  damageType: string[];
}

export interface Spell {
  name: string;
  url: string;
  image: string;
  level: number;
  levelLabel: string;
  tier?: string;
}

export interface OwnedItems {
  owned: string[];
}
