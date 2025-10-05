import { getItems } from '@/api/getItems.ts';
import PageHeader from '@/components/PageHeader';
import WeaponsList from '@/components/WeaponsList';
import type { SearchParams } from '@/types/SearchParams.ts';
import { cn } from '@/utils/className.ts';
import { cardoSans } from '@/utils/fonts.ts';

interface Props {
  searchParams: Promise<SearchParams>;
}

const collectionName = 'weapons';

export default async function WeaponsPage({ searchParams }: Props) {
  const data = await getItems(collectionName);
  const params = await searchParams;

  return (
    <div className={cn(cardoSans.className, 'flex h-full w-full flex-col items-start gap-10')}>
      <PageHeader title="Weapons" />
      <WeaponsList params={params} ownedItems={data.owned || []} collectionName={collectionName} />
    </div>
  );
}
