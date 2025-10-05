import { Fragment } from 'react';

import ListHeader from '@/components/ItemsList/ListHeader';
import SpellItem from '@/components/SpellsList/SpellItem';
import SpellsListFilters from '@/components/SpellsList/SpellsListFilters';
import useSpellsList from '@/components/SpellsList/hooks';
import type { SearchParams } from '@/types/SearchParams.ts';
import { cn } from '@/utils/className.ts';
import keyMerge from '@/utils/keyMerge.ts';

interface Props {
  params: SearchParams;
  ownedItems: string[];
  collectionName: string;
}

export default function SpellsList({ params, ownedItems, collectionName }: Props) {
  const { spells } = useSpellsList(params, ownedItems);
  const isSimplified = Boolean(params.simplified);

  return (
    <div className="flex w-full flex-col gap-3">
      <SpellsListFilters />
      <div
        className={cn('grid w-full grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-2 pb-10', {
          'grid-cols-[repeat(auto-fit,minmax(180px,1fr))]': isSimplified,
        })}
      >
        {spells.map(({ label, items }, index) => {
          return (
            <Fragment key={index}>
              <ListHeader label={label} count={items.length} />
              {items.map((item, itemIndex) => {
                return (
                  <SpellItem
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
