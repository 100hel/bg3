import { flatten } from 'lodash';

import { spellsCategoryFilter } from '@/components/Filters/utils';
import level0Tiers from '@/data/tiers/spells/level0.json';
import level1Tiers from '@/data/tiers/spells/level1.json';
import level2Tiers from '@/data/tiers/spells/level2.json';
import level3Tiers from '@/data/tiers/spells/level3.json';
import level4Tiers from '@/data/tiers/spells/level4.json';
import level5Tiers from '@/data/tiers/spells/level5.json';
import level6Tiers from '@/data/tiers/spells/level6.json';
import type { Spell } from '@/types/Item';
import type { SearchParams } from '@/types/SearchParams.ts';
import { filterByArrayStringParam, filterOwned } from '@/utils/filters';
import { type GroupedItemsList, groupItems, mapTiers, sortItems } from '@/utils/itemsList';
import spellsDataRaw from '@resources/spells/spells.json';

const allTiers = [
  ...level0Tiers,
  ...level1Tiers,
  ...level2Tiers,
  ...level3Tiers,
  ...level4Tiers,
  ...level5Tiers,
  ...level6Tiers,
];
const spellsWithTiers: Spell[] = flatten(
  spellsDataRaw.map(({ spellLabel, spellLevel, list }) => {
    return mapTiers(list, allTiers).map((spell) => {
      return {
        ...spell,
        level: spellLevel,
        levelLabel: spellLabel,
      };
    });
  }),
);

export default function useSpellsList(params: SearchParams, ownedItems: string[]) {
  const { groupBy = 'levelLabel', sortBy, tier, category, owned } = params;
  const categoryFilter = typeof category === 'string' ? spellsCategoryFilter[category] : undefined;
  const sortedSpells = sortItems(spellsWithTiers, sortBy);
  const groupedSpells = groupItems(sortedSpells, groupBy);

  const spells: GroupedItemsList<Spell> = groupedSpells
    .map(({ label, items }) => {
      return {
        label,
        items: sortItems(items, sortBy)
          .filter((item) => filterOwned(item.name, ownedItems, owned))
          .filter((item) => filterByArrayStringParam(item.tier, tier))
          .filter((item) => filterByArrayStringParam(String(item.level), categoryFilter)),
      };
    })
    .filter(({ items }) => items.length);

  return {
    spells,
  };
}
