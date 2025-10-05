'use client';

import Image from 'next/image';

import { putItems } from '@/api/putItems.ts';
import { cn } from '@/utils/className.ts';
import { rarityClass } from '@/utils/classNameMaps';

interface Props {
  name: string;
  collectionName: string;
  src: string;
  rarity?: string;
  size?: number;
  withPadding?: boolean;
}

export default function ItemImage({ src, name, collectionName, rarity, size = 50, withPadding }: Props) {
  return (
    <Image
      src={src}
      width={size}
      height={size}
      alt=""
      onClick={() => void putItems(collectionName, name)}
      className={cn(
        'border-gray-dark box-content shrink-0 cursor-pointer place-self-start rounded-sm border-1 hover:opacity-90',
        rarity && rarityClass[rarity]?.border,
        {
          'p-0.5': withPadding,
        },
      )}
      unoptimized
    />
  );
}
