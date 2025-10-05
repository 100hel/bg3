import { armourCategoryFilter, equipmentCategoryFilter } from '@/components/Filters/utils';
import amuletsTiers from '@/data/tiers/equipment/amulets.json';
import cloaksTiers from '@/data/tiers/equipment/cloaks.json';
import footwearTiers from '@/data/tiers/equipment/footwear.json';
import handwearTiers from '@/data/tiers/equipment/handwear.json';
import headwearTiers from '@/data/tiers/equipment/headwear.json';
import ringsTiers from '@/data/tiers/equipment/rings.json';
import shieldsTiers from '@/data/tiers/equipment/shields.json';
import type { Item } from '@/types/Item';
import type { SearchParams } from '@/types/SearchParams.ts';
import { filterByArrayStringParam, filterOwned } from '@/utils/filters';
import { type GroupedItemsList, mapTiers, sortItems } from '@/utils/itemsList';
import amuletsData from '@resources/equipment/amulets.json';
import cloaksData from '@resources/equipment/cloaks.json';
import footwearData from '@resources/equipment/footwear.json';
import handwearData from '@resources/equipment/handwear.json';
import headwearData from '@resources/equipment/headwear.json';
import ringsData from '@resources/equipment/rings.json';
import shieldsData from '@resources/equipment/shields.json';

const allTiers = [
  ...amuletsTiers,
  ...cloaksTiers,
  ...footwearTiers,
  ...handwearTiers,
  ...headwearTiers,
  ...ringsTiers,
  ...shieldsTiers,
];
const data: GroupedItemsList<Item> = [
  amuletsData,
  ringsData,
  headwearData,
  handwearData,
  footwearData,
  cloaksData,
  shieldsData,
].map((items: Array<Item>) => {
  return {
    label: items[0].type,
    items: mapTiers(items, allTiers),
  };
});

export default function useEquipmentList(params: SearchParams, ownedItems: string[]) {
  const { sortBy, rarity, act, tier, category, owned } = params;
  const categoryFilter = typeof category === 'string' ? equipmentCategoryFilter[category] : undefined;
  const weightFilter = typeof category === 'string' ? armourCategoryFilter[category] : undefined;

  const sortedData = sortItems(data, sortBy);
  const equipment: GroupedItemsList<Item> = sortedData
    .map(({ label, items }) => {
      return {
        label,
        items: sortItems(items, sortBy)
          .filter((item) => filterOwned(item.name, ownedItems, owned))
          .filter((item) => filterByArrayStringParam(item.rarity, rarity))
          .filter((item) => filterByArrayStringParam(item.location?.act, act))
          .filter((item) => filterByArrayStringParam(item.tier, tier))
          .filter((item) => filterByArrayStringParam(item.type, categoryFilter))
          .filter((item) => filterByArrayStringParam(item.armorType, weightFilter)),
      };
    })
    .filter(({ items }) => items.length);

  return {
    equipment,
  };
}
