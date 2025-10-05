import { Fragment } from 'react';

import ListHeader from '@/components/ItemsList/ListHeader';
import WeaponItem from '@/components/WeaponsList/WeaponItem';
import WeaponsListFilters from '@/components/WeaponsList/WeaponsListFilters';
import useWeaponsList from '@/components/WeaponsList/hooks.ts';
import type { SearchParams } from '@/types/SearchParams.ts';
import { cn } from '@/utils/className.ts';
import keyMerge from '@/utils/keyMerge';

interface Props {
  params: SearchParams;
  ownedItems: string[];
  collectionName: string;
}

export default function WeaponsList({ params, ownedItems, collectionName }: Props) {
  const { weapons } = useWeaponsList(params, ownedItems);
  const isSimplified = Boolean(params.simplified);

  return (
    <div className="flex w-full flex-col gap-3">
      <WeaponsListFilters />
      <div
        className={cn('grid w-full grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-2 pb-10', {
          'grid-cols-[repeat(auto-fit,minmax(180px,1fr))]': isSimplified,
        })}
      >
        {weapons.map(({ label, items }, index) => {
          return (
            <Fragment key={index}>
              <ListHeader label={label} count={items.length} />
              {items.map((weapon, weaponIndex) => {
                return (
                  <WeaponItem
                    key={keyMerge(index, weaponIndex)}
                    data={weapon}
                    simplified={Boolean(params.simplified)}
                    collectionName={collectionName}
                    isOwned={ownedItems.includes(weapon.name)}
                  />
                );
              })}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
