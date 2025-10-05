import FilterButton from '@/components/FilterButton';

export default function OwnedFilter() {
  return (
    <>
      <FilterButton paramKey="owned" value="owned" title="Owned" icon="/miscIcons/owned.png" className="bg-green-950" />
      <FilterButton
        paramKey="owned"
        value="unowned"
        title="Unowned"
        icon="/miscIcons/unowned.png"
        className="bg-red-950"
      />
    </>
  );
}
