import FilterButton from '@/components/FilterButton';
import CategoryFilter from '@/components/Filters/CategoryFilter';
import OwnedFilter from '@/components/Filters/OwnedFilter.tsx';
import TierFilter from '@/components/Filters/TierFilter';
import { spellsCategoryFilter } from '@/components/Filters/utils';

export default function SpellsListFilters() {
  return (
    <div className="flex flex-col flex-wrap items-center gap-2 whitespace-nowrap">
      <div className="flex flex-wrap items-center justify-center gap-2 whitespace-nowrap">
        <OwnedFilter />
        <FilterButton paramKey="simplified" value="true" label="Simple" />
        <span>Group by</span>
        <FilterButton paramKey="groupBy" value="tier" label="Tier" />
        <span>Sort by</span>
        <FilterButton paramKey="sortBy" value="tier" label="Tier" />
        <TierFilter />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 whitespace-nowrap">
        <span>Level</span>
        <CategoryFilter categories={spellsCategoryFilter} />
      </div>
    </div>
  );
}
