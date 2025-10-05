import FilterButton from '@/components/FilterButton';
import { groupingOrder } from '@/utils/itemsList';

export default function TierFilter() {
  return (
    <>
      <span>Tier</span>
      {groupingOrder.tier.map((tier, index) => {
        return <FilterButton key={index} paramKey="tier" value={tier} label={tier} isArrayParam />;
      })}
    </>
  );
}
