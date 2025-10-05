import type { PropsWithChildren } from 'react';

import ItemImage from '@/components/ItemImage';
import type { Item, Spell, Weapon } from '@/types/Item';

interface Props extends PropsWithChildren {
  data: Item | Weapon | Spell;
  imageSize?: number;
  collectionName: string;
}

export default function ItemHeader({ data, imageSize, collectionName, children }: Props) {
  const { name, url, image, tier } = data;

  return (
    <div className="flex w-full gap-2">
      <ItemImage
        name={name}
        collectionName={collectionName}
        src={image}
        rarity={'rarity' in data ? data.rarity : undefined}
        size={imageSize}
        withPadding={!!imageSize}
      />
      <div className="flex flex-col justify-center gap-1 overflow-hidden">
        <a href={url} target="_blank" rel="noreferrer" className="overflow-hidden">
          <h3 className="text-header-secondary truncate font-bold">{name}</h3>
        </a>
        {children}
      </div>
      <div className="text-legendary ml-auto">{tier}</div>
    </div>
  );
}
