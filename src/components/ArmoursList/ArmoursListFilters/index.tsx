import FilterButton from '@/components/FilterButton';
import ActFilter from '@/components/Filters/ActFilter';
import CategoryFilter from '@/components/Filters/CategoryFilter';
import OwnedFilter from '@/components/Filters/OwnedFilter.tsx';
import RarityFilter from '@/components/Filters/RarityFilter';
import TierFilter from '@/components/Filters/TierFilter';
import { armourCategoryFilter } from '@/components/Filters/utils';
import { armorTypeBackground } from '@/utils/classNameMaps';

export default function ArmoursListFilters() {
  return (
    <div className="flex flex-col flex-wrap items-center gap-2 whitespace-nowrap">
      <div className="flex flex-wrap items-center justify-center gap-2 whitespace-nowrap">
        <OwnedFilter />
        <FilterButton paramKey="simplified" value="true" label="Simple" />
        <span>Group by</span>
        <FilterButton paramKey="groupBy" value="armorType" label="Type" />
        <FilterButton paramKey="groupBy" value="location.act" label="Act" />
        <FilterButton paramKey="groupBy" value="tier" label="Tier" />
        <span>Sort by</span>
        <FilterButton paramKey="sortBy" value="rarity" label="Rarity" />
        <FilterButton paramKey="sortBy" value="tier" label="Tier" />
        <FilterButton paramKey="sortBy" value="armorClass" label="AC" />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 whitespace-nowrap">
        <RarityFilter />
        <TierFilter />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 whitespace-nowrap">
        <ActFilter />
        <span>Type</span>
        <CategoryFilter categories={armourCategoryFilter} classMapper={armorTypeBackground} iconPath="armourIcons" />
      </div>
    </div>
  );
}
