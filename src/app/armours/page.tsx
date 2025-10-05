import { getItems } from '@/api/getItems.ts';
import ArmoursList from '@/components/ArmoursList';
import PageHeader from '@/components/PageHeader';
import type { SearchParams } from '@/types/SearchParams.ts';
import { cn } from '@/utils/className.ts';
import { cardoSans } from '@/utils/fonts.ts';

interface Props {
  searchParams: Promise<SearchParams>;
}

const collectionName = 'armours';

export default async function ArmoursPage({ searchParams }: Props) {
  const data = await getItems(collectionName);
  const params = await searchParams;

  return (
    <div className={cn(cardoSans.className, 'flex h-full w-full flex-col items-start gap-10')}>
      <PageHeader title="Armours" />
      <ArmoursList params={params} collectionName={collectionName} ownedItems={data.owned || []} />
    </div>
  );
}
