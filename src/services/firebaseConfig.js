import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyC7YRYOFsC9fhl3inUqvPAbwipISSD4-yQ",
  authDomain: "renkli-testler.firebaseapp.com",
  projectId: "renkli-testler",
  storageBucket: "renkli-testler.firebasestorage.app",
  messagingSenderId: "1098357008056",
  appId: "1:1098357008056:web:85b9da874c05e5431cb64d"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);