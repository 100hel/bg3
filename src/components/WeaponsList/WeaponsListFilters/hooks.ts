import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export default function useFilters() {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const pathname = usePathname();
  const { replace } = useRouter();

  function isParamActive(paramKey: string, value: string) {
    const values = params.getAll(paramKey);

    return values.includes(value);
  }

  function toggleStringParam(paramKey: string, value: string) {
    if (params.get(paramKey) === value) {
      params.delete(paramKey, value);
    } else {
      params.set(paramKey, value);
    }

    replace(`${pathname}?${params.toString()}`);
  }

  function toggleArrayParam(paramKey: string, value: string) {
    const isActive = isParamActive(paramKey, value);

    if (isActive) {
      params.delete(paramKey, value);
    } else {
      params.append(paramKey, value);
    }

    replace(`${pathname}?${params.toString()}`);
  }

  return {
    params,
    toggleStringParam,
    toggleArrayParam,
    isParamActive,
  };
}
