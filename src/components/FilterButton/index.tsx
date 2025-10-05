'use client';

import Image from 'next/image';

import Button from '@/components/Button';
import useFilters from '@/components/WeaponsList/WeaponsListFilters/hooks';
import { cn } from '@/utils/className';

interface Props {
  paramKey: string;
  value: string;
  label?: string;
  icon?: string;
  isArrayParam?: boolean;
  className?: string;
  title?: string;
}

export default function FilterButton({ paramKey, value, isArrayParam, className, label, icon, title }: Props) {
  const { isParamActive, toggleStringParam, toggleArrayParam } = useFilters();

  const isSelected = isParamActive(paramKey, value);
  const toggleMethod = isArrayParam ? toggleArrayParam : toggleStringParam;

  return (
    <Button
      variant={isSelected ? 'reverse' : 'normal'}
      size="small"
      title={title || label}
      onClick={() => {
        toggleMethod(paramKey, value);
      }}
      className={cn(
        {
          'w-7 px-0': label?.length === 1,
          'p-0.5': !!icon,
        },
        className,
        isSelected && 'border-blue-300',
      )}
    >
      {label}
      {icon && <Image src={icon} alt="" width={20} height={20} />}
    </Button>
  );
}
