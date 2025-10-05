import FilterButton from '@/components/FilterButton';
import ActFilter from '@/components/Filters/ActFilter';
import CategoryFilter from '@/components/Filters/CategoryFilter';
import OwnedFilter from '@/components/Filters/OwnedFilter.tsx';
import RarityFilter from '@/components/Filters/RarityFilter';
import TierFilter from '@/components/Filters/TierFilter';
import { weaponCategoryFilters } from '@/components/Filters/utils';

export default function WeaponsListFilters() {
  return (
    <div className="flex flex-col flex-wrap items-center gap-2 whitespace-nowrap">
      <div className="flex flex-wrap items-center justify-center gap-2 whitespace-nowrap">
        <OwnedFilter />
        <FilterButton paramKey="simplified" value="true" label="Simple" />
        <span>Group by</span>
        <FilterButton paramKey="groupBy" value="location.act" label="Act" />
        <FilterButton paramKey="groupBy" value="type" label="Type" />
        <FilterButton paramKey="groupBy" value="tier" label="Tier" />
        <span>Sort by</span>
        <FilterButton paramKey="sortBy" value="rarity" label="Rarity" />
        <FilterButton paramKey="sortBy" value="tier" label="Tier" />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 whitespace-nowrap">
        <RarityFilter />
        <ActFilter />
        <TierFilter />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 whitespace-nowrap">
        <span>Category</span>
        <CategoryFilter categories={weaponCategoryFilters} iconPath="weaponIcons" />
      </div>
    </div>
  );
}
