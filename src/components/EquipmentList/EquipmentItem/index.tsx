import Image from 'next/image';

import ItemHeader from '@/components/ItemsList/Item/ItemHeader';
import LocationArea from '@/components/ItemsList/Item/LocationArea';
import SimplifiedItem from '@/components/ItemsList/Item/SimplifiedItem';
import type { Item } from '@/types/Item';
import { cn } from '@/utils/className';
import { armorTypeBackground } from '@/utils/classNameMaps';

interface Props {
  data: Item;
  simplified?: boolean;
  isOwned: boolean;
  collectionName: string;
}

export default function EquipmentItem({ data, simplified, collectionName, isOwned }: Props) {
  const { armorType, armorClass, location } = data;

  if (simplified) {
    return (
      <SimplifiedItem
        data={data}
        isOwned={isOwned}
        imageSize={36}
        collectionName={collectionName}
        overImageElement={
          armorType && (
            <Image
              src={`/armourIcons/${armorType === 'nonArmour' ? 'clothing' : armorType}.png`}
              alt=""
              width={10}
              height={10}
              className={cn('box-content rounded-full bg-gray-700 p-0.5', armorTypeBackground[armorType])}
            />
          )
        }
      />
    );
  }

  return (
    <div
      className={cn('border-gray-dark flex flex-col gap-2 rounded-md border-1 p-2', {
        'border-legendary-active': isOwned,
      })}
    >
      <ItemHeader data={data} imageSize={46} collectionName={collectionName}>
        <div className="flex items-center gap-1">
          {armorClass && (
            <span className="text-description">
              <span className="text-veryRare-active">{armorClass}</span> Armour Class
            </span>
          )}
          {armorType && (
            <Image
              src={`/armourIcons/${armorType === 'nonArmour' ? 'clothing' : armorType}.png`}
              alt=""
              width={15}
              height={15}
              className={cn('ml-1 box-content rounded-full bg-gray-700 p-0.5', armorTypeBackground[armorType])}
            />
          )}
        </div>
      </ItemHeader>
      <LocationArea location={location} />
    </div>
  );
}
