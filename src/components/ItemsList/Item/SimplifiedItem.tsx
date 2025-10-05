import type { ReactNode } from 'react';

import ItemImage from '@/components/ItemImage';
import type { Item, Spell, Weapon } from '@/types/Item';
import { cn } from '@/utils/className.ts';

interface Props {
  data: Item | Weapon | Spell;
  imageSize?: number;
  overImageElement?: ReactNode;
  isOwned: boolean;
  collectionName: string;
}

export default function SimplifiedItem({ data, imageSize, isOwned, overImageElement, collectionName }: Props) {
  const { name, url, image, tier } = data;

  return (
    <div className="flex w-full items-center gap-2 overflow-hidden text-sm">
      <div className="relative shrink-0">
        <ItemImage
          src={image}
          collectionName={collectionName}
          rarity={'rarity' in data ? data.rarity : undefined}
          size={imageSize || 40}
          withPadding={!!imageSize}
          name={name}
        />
        {overImageElement && <span className="absolute top-0.5 left-0.5">{overImageElement}</span>}
      </div>
      <a href={url} target="_blank" rel="noreferrer">
        <h3
          className={cn('text-text-secondary line-clamp-2 font-bold', {
            'text-header-secondary': isOwned,
          })}
        >
          {name} {tier ? <span className="text-text-secondary">({tier})</span> : ''}
        </h3>
      </a>
    </div>
  );
}
