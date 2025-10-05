import { weaponCategoryFilters } from '@/components/Filters/utils';
import lightTiers from '@/data/tiers/weapons/light.json';
import oneHandedTiers from '@/data/tiers/weapons/oneHanded.json';
import polearmsTiers from '@/data/tiers/weapons/polearms.json';
import quarterstavesTiers from '@/data/tiers/weapons/quarterstaves.json';
import rangedTiers from '@/data/tiers/weapons/ranged.json';
import simpleTiers from '@/data/tiers/weapons/simple.json';
import twoHandedTiers from '@/data/tiers/weapons/twoHanded.json';
import versatileTiers from '@/data/tiers/weapons/versatile.json';
import type { Weapon } from '@/types/Item';
import type { SearchParams } from '@/types/SearchParams.ts';
import { filterByArrayStringParam, filterOwned } from '@/utils/filters';
import type { GroupedItemsList } from '@/utils/itemsList';
import { groupItems, mapTiers, sortItems } from '@/utils/itemsList';
import weaponsDataNoTiers from '@resources/weapons/weapons.json';

const allTiers = [
  ...lightTiers,
  ...oneHandedTiers,
  ...polearmsTiers,
  ...quarterstavesTiers,
  ...rangedTiers,
  ...simpleTiers,
  ...twoHandedTiers,
  ...versatileTiers,
];
const weaponsData = mapTiers(weaponsDataNoTiers, allTiers);

export default function useWeaponsList(params: SearchParams, ownedItems: string[]) {
  const { sortBy, rarity, act, groupBy, tier: tierFilter, category, owned } = params;
  const categoryFilter = typeof category === 'string' ? weaponCategoryFilters[category] : undefined;

  const sortedWeapons = sortItems(weaponsData, sortBy);
  const weapons: GroupedItemsList<Weapon> = groupItems(sortedWeapons, groupBy)
    .map(({ label, items }) => {
      return {
        label,
        items: items
          .filter((item) => filterOwned(item.name, ownedItems, owned))
          .filter((item) => filterByArrayStringParam(item.rarity, rarity))
          .filter((item) => filterByArrayStringParam(item.location?.act, act))
          .filter((item) => filterByArrayStringParam(item.tier, tierFilter))
          .filter((item) => filterByArrayStringParam(item.type, categoryFilter)),
      };
    })
    .filter(({ items }) => items.length);

  return {
    weapons,
  };
}
