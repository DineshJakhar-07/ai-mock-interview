// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import {getAuth} from 'firebase/auth';
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyCBozegOhSujIVjyHz9Qmmx-sJUbX-T9mo",
  authDomain: "prepwise1-9cb7e.firebaseapp.com",
  projectId: "prepwise1-9cb7e",
  storageBucket: "prepwise1-9cb7e.firebasestorage.app",
  messagingSenderId: "40084524730",
  appId: "1:40084524730:web:5449b62d67023092e1fc83",
  measurementId: "G-71TX38LH1X"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app)