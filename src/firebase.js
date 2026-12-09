// Firebase SDK
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBUpcfHfGIx2s1-Dq6P_jB1i-Fuoqd6Rhs",
  authDomain: "blog-a7a97.firebaseapp.com",
  projectId: "blog-a7a97",
  storageBucket: "blog-a7a97.firebasestorage.app",
  messagingSenderId: "287299823339",
  appId: "1:287299823339:web:1b6d8dabeec6e6362280ae",
  measurementId: "G-BDLS90Y3RL",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Analytics
// const analytics = getAnalytics(app);

// Authentication
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Firestore
const db = getFirestore(app);

export { auth, provider, db };
