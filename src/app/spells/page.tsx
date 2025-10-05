import { getItems } from '@/api/getItems.ts';
import PageHeader from '@/components/PageHeader';
import SpellsList from '@/components/SpellsList';
import type { SearchParams } from '@/types/SearchParams.ts';
import { cn } from '@/utils/className.ts';
import { cardoSans } from '@/utils/fonts.ts';

interface Props {
  searchParams: Promise<SearchParams>;
}

const collectionName = 'spells';

export default async function SpellsPage({ searchParams }: Props) {
  const data = await getItems(collectionName);
  const params = await searchParams;

  return (
    <div className={cn(cardoSans.className, 'flex h-full w-full flex-col items-start gap-10')}>
      <PageHeader title="Spells" />
      <SpellsList params={params} collectionName={collectionName} ownedItems={data.owned || []} />
    </div>
  );
}
