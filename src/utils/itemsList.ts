import { orderBy, uniq } from 'lodash';
import type { ValueOf } from 'next/constants';

export type GroupedItemsList<T> = GroupedItems<T>[];

interface GroupedItems<T> {
  label: string;
  items: T[];
}

export const groupingOrder = {
  tier: ['S', 'A', 'B', 'C', 'D'],
  rarity: ['uncommon', 'rare', 'veryRare', 'legendary', 'story'],
  location: {
    act: [1, 2, 3],
  },
};

interface TierCategory {
  tier: string;
  items: string[];
}

function mergeTiers(allTiers: TierCategory[]) {
  const tiers = groupingOrder.tier;

  return tiers.map((tier) => {
    const items = allTiers.filter((element) => element.tier === tier).map(({ items }) => items);

    return {
      tier,
      items: items.flat(),
    };
  });
}

export function mapTiers<T extends { name: string }>(itemsList: T[], tiers: TierCategory[]) {
  const mergedTiers = mergeTiers(tiers);

  return itemsList.map((item) => ({
    ...item,
    tier: mergedTiers.find(({ items }) => items.includes(item.name))?.tier,
  }));
}

function getNestedValue<T>(groupByKey: keyof T, item: T): ValueOf<T>[] | undefined {
  const keys = String(groupByKey).split('.') as unknown as (keyof T)[];

  return keys.reduce((obj, key) => {
    return obj?.[key] as T;
  }, item) as ValueOf<T>[];
}

export function sortItems<T>(items: T[], sortByKeyTemp: unknown, order?: 'asc' | 'desc'): T[] {
  const sortByKey = sortByKeyTemp as keyof T;
  const groupByCategory = getNestedValue(sortByKey, groupingOrder as T);
  const descItems = ['rarity', 'armorClass'];
  const sortOrder = order || descItems.includes(sortByKey as string) ? 'desc' : 'asc';

  return orderBy(
    items,
    (item) => {
      const value = getNestedValue(sortByKey, item);

      if (groupByCategory) {
        const itemOrder = value === undefined ? -1 : groupByCategory.indexOf(value as ValueOf<T>);

        return itemOrder === -1 ? Infinity : itemOrder;
      }

      return value;
    },
    sortOrder,
  );
}

export function groupItems<T>(items: T[], groupByKeyUnknown: unknown): GroupedItemsList<T> {
  if (!groupByKeyUnknown) {
    return [
      {
        label: '',
        items,
      },
    ];
  }

  const groupByKey = groupByKeyUnknown as keyof T;
  const groupByCategory =
    getNestedValue(groupByKey, groupingOrder as T) || uniq(items.map((item) => getNestedValue(groupByKey, item)));

  return groupByCategory.map((groupByValue: unknown) => {
    const groupedItems = items.filter((item) => {
      return String(getNestedValue(groupByKey, item)) === String(groupByValue);
    });

    return {
      label: String(groupByValue) === 'undefined' ? '' : String(groupByValue),
      items: groupedItems,
    };
  });
}
