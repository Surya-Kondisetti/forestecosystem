import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyBTsdm1JhFDl5fRacavWbjiJmJ-8FXuRbQ",
  authDomain: "forest-d91fc.firebaseapp.com",
  projectId: "forest-d91fc",
  storageBucket: "forest-d91fc.appspot.com",
  messagingSenderId: "523551806074",
  appId: "1:523551806074:web:d49ad2e15c30c1384261c3",
  measurementId: "G-L12LKV2LDJ",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const firestore = getFirestore(app);

export { auth, firestore };
