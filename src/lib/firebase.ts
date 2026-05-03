import { initializeApp } from 'firebase/app';
import { getAuth, signOut, onAuthStateChanged, signInWithPopup, GoogleAuthProvider, type User, type Unsubscribe, type UserCredential } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBIMZRuVRR7xPU5S_PlcTYWBJjoRYQwlVM",
  authDomain: "tutor-management-c4077.firebaseapp.com",
  projectId: "tutor-management-c4077",
  storageBucket: "tutor-management-c4077.firebasestorage.app",
  messagingSenderId: "450852656614",
  appId: "1:450852656614:web:6376bf7fa56f2fc7373227",
  measurementId: "G-66XBWSL17H"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged };
export type { User, Unsubscribe, UserCredential };
