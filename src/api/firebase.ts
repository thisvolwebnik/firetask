import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAQirb8jt0CacGUd_-NIgUMPTA1xnnVwvI",
  authDomain: "firetask-6bd38.firebaseapp.com",
  projectId: "firetask-6bd38",
  storageBucket: "firetask-6bd38.firebasestorage.app",
  messagingSenderId: "252179529731",
  appId: "1:252179529731:web:68c9f6211d2e5fb1660e36",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
