import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBoee-ktx9pG5g7JAfse1qlAeGNZHgSDwM',
  authDomain: 'secret-friend-app-431ab.firebaseapp.com',
  projectId: 'secret-friend-app-431ab',
  storageBucket: 'secret-friend-app-431ab.firebasestorage.app',
  messagingSenderId: '203790407346',
  appId: '1:203790407346:web:240c83e66d400a113e1bab',
};

const app = initializeApp(firebaseConfig);
// Exportar la base de datos Firestore
export const db = getFirestore(app);
