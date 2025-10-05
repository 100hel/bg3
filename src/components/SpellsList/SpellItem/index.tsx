import ItemHeader from '@/components/ItemsList/Item/ItemHeader';
import SimplifiedItem from '@/components/ItemsList/Item/SimplifiedItem';
import type { Spell } from '@/types/Item';
import { cn } from '@/utils/className.ts';

interface Props {
  data: Spell;
  simplified?: boolean;
  isOwned: boolean;
  collectionName: string;
}

export default function SpellItem({ data, simplified, collectionName, isOwned }: Props) {
  if (simplified) {
    return (
      <SimplifiedItem
        data={data}
        isOwned={isOwned}
        imageSize={35}
        collectionName={collectionName}
        overImageElement={<span className="text-legendary bg-background">{String(data.level)}</span>}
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
        <span className="text-text-secondary">
          <span className="text-legendary">{data.level}</span> Spell Level
        </span>
      </ItemHeader>
    </div>
  );
}
