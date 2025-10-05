import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyArojb4tY-KWCR0tBD0I-9fHVmtPJfGQM4',
  authDomain: 'games-8f357.firebaseapp.com',
  projectId: 'games-8f357',
  storageBucket: 'games-8f357.appspot.com',
  messagingSenderId: '541476640849',
  appId: '1:541476640849:web:c9d3c2f0ad9206c47a0070',
};

const app = initializeApp(firebaseConfig);
export const database = getFirestore(app);
