'use server';

import { doc, getDoc, setDoc } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';

import type { OwnedItems } from '@/types/Item.ts';
import { database } from '@/utils/firebase.ts';

function getOwnedItemsValue(ownedItems: string[], item: string) {
  if (ownedItems.includes(item)) {
    return { owned: ownedItems.filter((ownedItem) => ownedItem !== item) };
  } else {
    return { owned: [...ownedItems, item] };
  }
}

export async function putItems(collectionName: string, item: string) {
  'use server';

  let ownedItems: string[] = [];
  const docRef = doc(database, 'bg3', collectionName);
  const snapshot = await getDoc(docRef);

  if (snapshot.exists()) {
    ownedItems = (snapshot.data() as OwnedItems | undefined)?.owned || [];
  }

  const newValue = getOwnedItemsValue(ownedItems, item);
  await setDoc(docRef, newValue);
  revalidatePath(`/${collectionName}`);
}
