import { Fragment } from 'react';

import EquipmentItem from '@/components/EquipmentList/EquipmentItem';
import EquipmentListFilters from '@/components/EquipmentList/EquipmentListFilters';
import useEquipmentList from '@/components/EquipmentList/hooks';
import ListHeader from '@/components/ItemsList/ListHeader';
import type { SearchParams } from '@/types/SearchParams.ts';
import { cn } from '@/utils/className.ts';
import keyMerge from '@/utils/keyMerge.ts';

interface Props {
  params: SearchParams;
  ownedItems: string[];
  collectionName: string;
}

export default function EquipmentList({ params, ownedItems, collectionName }: Props) {
  const { equipment } = useEquipmentList(params, ownedItems);
  const isSimplified = Boolean(params.simplified);

  return (
    <div className="flex w-full flex-col gap-3">
      <EquipmentListFilters />
      <div
        className={cn('grid w-full grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-2 pb-10', {
          'grid-cols-[repeat(auto-fit,minmax(180px,1fr))]': isSimplified,
        })}
      >
        {equipment.map(({ label, items }, index) => {
          return (
            <Fragment key={index}>
              <ListHeader label={label} count={items.length} />
              {items.map((item, itemIndex) => {
                return (
                  <EquipmentItem
                    key={keyMerge(index, itemIndex)}
                    data={item}
                    simplified={Boolean(params.simplified)}
                    collectionName={collectionName}
                    isOwned={ownedItems.includes(item.name)}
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
