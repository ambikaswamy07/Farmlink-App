// firebaseConfig.js
// Put this file in the same path you already import from (e.g. app/firebaseConfig.js)

// 1) Import modular Firebase functions
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // optional, if you upload images

// 2) Your Firebase configuration
// Replace the values below with your project's values from Firebase console.
const firebaseConfig = {
  apiKey: "AIzaSyC0n5AlCIFKlbyOeA96jaon8HddJMFxQlU",
  authDomain: "farmlink-app-dfa53.firebaseapp.com",
  projectId: "farmlink-app-dfa53",
  storageBucket: "farmlink-app-dfa53.firebasestorage.app",
  messagingSenderId: "93012992049",
  appId: "1:93012992049:web:4196e86a445f60b0eb3510",
};

// 3) Initialize Firebase
const app = initializeApp(firebaseConfig);

// 4) Exports: auth, firestore (db), storage (optional), and app
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage ? getStorage(app) : null;

export default app;