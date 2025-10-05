import { startCase } from 'lodash';

import FilterButton from '@/components/FilterButton';
import type { CategoriesFilter } from '@/components/Filters/utils';

interface Props {
  categories: CategoriesFilter;
  iconPath?: string;
  classMapper?: { [key: string]: string };
}

export default function CategoryFilter({ categories, iconPath, classMapper }: Props) {
  return (
    <>
      {Object.keys(categories).map((category) => (
        <FilterButton
          key={category}
          paramKey="category"
          value={category}
          icon={iconPath && `/${iconPath}/${category}.png`}
          label={iconPath ? undefined : category}
          title={startCase(category)}
          className={classMapper?.[category]}
        />
      ))}
    </>
  );
}
