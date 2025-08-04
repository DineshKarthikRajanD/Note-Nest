import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA1L_0UttL0DIVlypU9gfUvqHR-7Fq4_V0",
  authDomain: "notenest-23568.firebaseapp.com",
  projectId: "notenest-23568",
  storageBucket: "notenest-23568.firebasestorage.app",
  messagingSenderId: "197055637264",
  appId: "1:197055637264:web:4e98b290409c570943a795",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
