import { Fragment } from 'react';

import ArmoursListFilters from '@/components/ArmoursList/ArmoursListFilters';
import useArmoursList from '@/components/ArmoursList/hooks.ts';
import EquipmentItem from '@/components/EquipmentList/EquipmentItem';
import ListHeader from '@/components/ItemsList/ListHeader';
import type { SearchParams } from '@/types/SearchParams.ts';
import { cn } from '@/utils/className.ts';
import keyMerge from '@/utils/keyMerge.ts';

interface Props {
  params: SearchParams;
  ownedItems: string[];
  collectionName: string;
}

export default function ArmoursList({ params, ownedItems, collectionName }: Props) {
  const { armours } = useArmoursList(params, ownedItems);
  const isSimplified = Boolean(params.simplified);

  return (
    <div className="flex w-full flex-col gap-3">
      <ArmoursListFilters />
      <div
        className={cn('grid w-full grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-2 pb-10', {
          'grid-cols-[repeat(auto-fit,minmax(180px,1fr))]': isSimplified,
        })}
      >
        {armours.map(({ label, items }, index) => {
          return (
            <Fragment key={index}>
              <ListHeader label={label} count={items.length} />
              {items.map((armour, armourIndex) => {
                return (
                  <EquipmentItem
                    key={keyMerge(index, armourIndex)}
                    data={armour}
                    simplified={Boolean(params.simplified)}
                    collectionName={collectionName}
                    isOwned={ownedItems.includes(armour.name)}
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
