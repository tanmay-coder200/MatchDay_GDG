// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBnfEBo8qOiwQpB7fEcD2C4CTAntsRbOi4",
  authDomain: "finalmatch-a9b3f.firebaseapp.com",
  projectId: "finalmatch-a9b3f",
  storageBucket: "finalmatch-a9b3f.firebasestorage.app",
  messagingSenderId: "960173038930",
  appId: "1:960173038930:web:4e5d57cd1b2512cfda2e8b",
  measurementId: "G-GLB8NB5YM5",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, app, analytics, auth };
