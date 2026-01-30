import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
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

// Google Provider
export const googleProvider = new GoogleAuthProvider();
export default app;

// Function Auth

/*
 * Sign in to Google
 * @returns Promise User
 * */
export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Error sign in to Google", error);
    throw error;
  }
};

/*
 * Logout
 * */
export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error logout", error);
    throw error;
  }
};

export type { User };
