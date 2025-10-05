import FilterButton from '@/components/FilterButton';

export default function ActFilter() {
  return (
    <>
      <span>Act</span>
      {['1', '2', '3'].map((act, index) => {
        return <FilterButton key={index} paramKey="act" value={act} label={act} isArrayParam />;
      })}
    </>
  );
}
