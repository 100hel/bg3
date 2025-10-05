import { armourCategoryFilter } from '@/components/Filters/utils';
import clothingTiers from '@/data/tiers/armors/clothing.json';
import heavyTiers from '@/data/tiers/armors/heavy.json';
import lightTiers from '@/data/tiers/armors/light.json';
import mediumTiers from '@/data/tiers/armors/medium.json';
import type { Armour } from '@/types/Item';
import type { SearchParams } from '@/types/SearchParams.ts';
import { filterByArrayStringParam, filterOwned } from '@/utils/filters';
import { type GroupedItemsList, groupItems, mapTiers, sortItems } from '@/utils/itemsList';
import armourDataNoTiers from '@resources/equipment/armour.json';
import clothingDataNoTiers from '@resources/equipment/clothing.json';

const allTiers = [...clothingTiers, ...lightTiers, ...mediumTiers, ...heavyTiers];
const armoursWithTiers = mapTiers([...clothingDataNoTiers, ...armourDataNoTiers], allTiers);

export default function useArmoursList(params: SearchParams, ownedItems: string[]) {
  const { groupBy, sortBy, rarity, act, tier, category, owned } = params;
  const categoryFilter = typeof category === 'string' ? armourCategoryFilter[category] : undefined;
  const sortedArmours = sortItems(armoursWithTiers, sortBy);
  const groupedArmours = groupItems(sortedArmours, groupBy);

  const armours: GroupedItemsList<Armour> = groupedArmours
    .map(({ label, items }) => {
      return {
        label,
        items: sortItems(items, sortBy)
          .filter((item) => filterOwned(item.name, ownedItems, owned))
          .filter((item) => filterByArrayStringParam(item.rarity, rarity))
          .filter((item) => filterByArrayStringParam(item.location?.act, act))
          .filter((item) => filterByArrayStringParam(item.tier, tier))
          .filter((item) => filterByArrayStringParam(item.armorType, categoryFilter)),
      };
    })
    .filter(({ items }) => items.length);

  return {
    armours,
  };
}
