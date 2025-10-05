import { Fragment } from 'react';

import ItemHeader from '@/components/ItemsList/Item/ItemHeader';
import LocationArea from '@/components/ItemsList/Item/LocationArea';
import SimplifiedItem from '@/components/ItemsList/Item/SimplifiedItem';
import type { DamageType, Weapon } from '@/types/Item';
import { cn } from '@/utils/className';
import { damageTypeClass } from '@/utils/classNameMaps';

interface Props {
  data: Weapon;
  simplified?: boolean;
  isOwned: boolean;
  collectionName: string;
}

export default function WeaponItem({ data, simplified, isOwned, collectionName }: Props) {
  const { damage, damageType, location } = data;

  if (simplified) {
    return <SimplifiedItem data={data} isOwned={isOwned} collectionName={collectionName} />;
  }

  return (
    <div
      className={cn('border-gray-dark flex flex-col gap-2 rounded-md border-1 p-2', {
        'border-legendary-active': isOwned,
      })}
    >
      <ItemHeader data={data} collectionName={collectionName}>
        <span className={cn(`text-text-secondary grid grid-cols-[auto_auto] gap-x-2 self-start text-sm`)}>
          {damageType.map((damageType, index) => {
            const type = damageType as DamageType;

            return (
              <Fragment key={index}>
                <span className={damageTypeClass[type]}>{damageType}</span>
                <span className={damageTypeClass[type]}>{damage[index]}</span>
              </Fragment>
            );
          })}
        </span>
      </ItemHeader>
      <LocationArea location={location} />
    </div>
  );
}
