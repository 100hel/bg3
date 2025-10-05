import { spellLevelList } from '@/types/Item';

export interface CategoriesFilter {
  [key: string]: string[];
}

export const weaponCategoryFilters: CategoriesFilter = {
  light: ['Shortswords', 'Scimitars', 'Daggers'],
  oneHanded: ['Rapiers', 'Morningstars', 'Flails', 'War Picks'],
  polearms: ['Spears', 'Glaives', 'Halberds', 'Pikes'],
  quarterstaves: ['Quarterstaves'],
  ranged: ['Hand Crossbows', 'Shortbows', 'Longbows', 'Light Crossbows', 'Heavy Crossbows'],
  simple: ['Javelins', 'Handaxes', 'Maces', 'Clubs', 'Light Hammers', 'Sickles'],
  twoHanded: ['Greataxes', 'Greatclubs', 'Greatswords', 'Mauls'],
  versatile: ['Battleaxes', 'Longswords', 'Warhammers', 'Tridents'],
  bladesinger: ['Longswords', 'Scimitars', 'Shortswords', 'Rapiers', 'Daggers', 'Sickles'],
};

export const armourCategoryFilter: CategoriesFilter = {
  clothing: ['clothing', 'nonArmour'],
  light: ['light'],
  medium: ['medium'],
  heavy: ['heavy'],
};

export const equipmentCategoryFilter: CategoriesFilter = {
  amulets: ['Amulets'],
  rings: ['Rings'],
  headwear: ['Headwear'],
  handwear: ['Handwear'],
  footwear: ['Footwear'],
  cloaks: ['Cloaks'],
  shields: ['Shields'],
};

function getSpellsCategoryFilter() {
  const category: CategoriesFilter = {};

  spellLevelList.forEach((level) => {
    category[level] = [level];
  });

  return category;
}

export const spellsCategoryFilter = getSpellsCategoryFilter();
