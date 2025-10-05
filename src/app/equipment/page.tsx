import { getItems } from '@/api/getItems.ts';
import EquipmentList from '@/components/EquipmentList';
import PageHeader from '@/components/PageHeader';
import type { SearchParams } from '@/types/SearchParams.ts';
import { cn } from '@/utils/className.ts';
import { cardoSans } from '@/utils/fonts.ts';

interface Props {
  searchParams: Promise<SearchParams>;
}

const collectionName = 'equipment';

export default async function EquipmentPage({ searchParams }: Props) {
  const data = await getItems(collectionName);
  const params = await searchParams;

  return (
    <div className={cn(cardoSans.className, 'flex h-full w-full flex-col items-start gap-10')}>
      <PageHeader title="Equipment" />
      <EquipmentList params={params} collectionName={collectionName} ownedItems={data.owned || []} />
    </div>
  );
}
