import { isArray } from 'lodash';

function filterByStringParam(value?: string | number, filterValue?: string | string[]) {
  if (filterValue) {
    return String(value) === String(filterValue);
  }

  return true;
}

export function filterByArrayStringParam(value?: string | number, filterValue?: string | string[]) {
  if (!filterValue) {
    return true;
  }

  if (isArray(filterValue)) {
    return filterValue.includes(String(value));
  }

  return filterByStringParam(value, filterValue);
}

export function filterOwned(name: string, ownedItems: string[], filterValue?: string | string[]) {
  if (filterValue === 'owned') {
    return ownedItems.includes(name);
  } else if (filterValue === 'unowned') {
    return !ownedItems.includes(name);
  }

  return true;
}
