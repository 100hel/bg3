import { doc, getDoc, setDoc } from 'firebase/firestore';

import type { OwnedItems } from '@/types/Item.ts';
import { database } from '@/utils/firebase.ts';

export async function getItems(collectionName: string): Promise<OwnedItems> {
  const docRef = doc(database, 'bg3', collectionName);
  const snapshot = await getDoc(docRef);
  const defaultValue = { owned: [] };

  if (snapshot.exists()) {
    return (snapshot.data() as OwnedItems | undefined) || defaultValue;
  } else {
    await setDoc(docRef, defaultValue);

    return defaultValue;
  }
}
