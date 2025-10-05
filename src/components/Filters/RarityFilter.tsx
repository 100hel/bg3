import FilterButton from '@/components/FilterButton';
import { rarityList } from '@/types/Item';
import { cn } from '@/utils/className';
import { rarityClass } from '@/utils/classNameMaps';

export default function RarityFilter() {
  return (
    <>
      <span>Rarity</span>
      {rarityList.map((rarity, index) => {
        return (
          <FilterButton
            key={index}
            paramKey="rarity"
            value={rarity}
            label={rarity.toUpperCase()[0]}
            className={cn(rarityClass[rarity]?.text)}
            isArrayParam
          />
        );
      })}
    </>
  );
}
