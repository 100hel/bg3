interface FullColorClass {
  text: string;
  textActive: string;
  border: string;
  background: string;
}

interface FullColorClassKey {
  [key: string]: FullColorClass | undefined;
}

export const damageTypeClass = {
  Psychic: 'text-psychic',
  Physical: 'text-physical',
  Force: 'text-force',
  Fire: 'text-fire',
  Radiant: 'text-radiant',
  Acid: 'text-acid',
  Poison: 'text-poison',
  Necrotic: 'text-necrotic',
  Healing: 'text-healing',
  Cold: 'text-cold',
  Lightning: 'text-lightning',
  Thunder: 'text-thunder',
};

export const rarityClass: FullColorClassKey = {
  uncommon: {
    text: 'text-uncommon',
    textActive: 'text-uncommon-active',
    border: 'border-uncommon',
    background: 'bg-uncommon',
  },
  rare: {
    text: 'text-rare',
    textActive: 'text-rare-active',
    border: 'border-rare',
    background: 'bg-rare',
  },
  veryRare: {
    text: 'text-veryRare',
    textActive: 'text-veryRare-active',
    border: 'border-veryRare',
    background: 'bg-veryRare',
  },
  legendary: {
    text: 'text-legendary',
    textActive: 'text-legendary-active',
    border: 'border-legendary',
    background: 'bg-legendary',
  },
  story: {
    text: 'text-story',
    textActive: 'text-story-active',
    border: 'border-story',
    background: 'bg-story',
  },
};

export const armorTypeBackground: { [key: string]: string } = {
  clothing: 'bg-gray-700',
  light: 'bg-green-950',
  medium: 'bg-yellow-800',
  heavy: 'bg-red-900',
};
