// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration from environment variables
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Validate and initialize Firebase
// Note: Environment variables are replaced at build time by Vite
// If not set during build, they will be undefined but that's handled gracefully
let app = null;
let db = null;
let auth = null;

try {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    if (typeof window !== "undefined") {
      // Only log warning in browser (runtime), not during build
      console.warn(
        "⚠️ Missing Firebase configuration. Using local mock data.\n" +
        "To enable Firebase, set VITE_FIREBASE_API_KEY and VITE_FIREBASE_PROJECT_ID environment variables.\n" +
        "Check ENV_SETUP.md for instructions."
      );
    }
    // Don't initialize Firebase if config is missing - AppContext will use mock data
  } else {
    // Initialize Firebase with actual config
    app = initializeApp(firebaseConfig);
    // Initialize Firestore and Auth only if app was successfully initialized
    db = getFirestore(app);
    auth = getAuth(app);
  }
} catch (error) {
  // If Firebase initialization fails, log error but continue
  // AppContext will handle fallback to mock data
  if (typeof window !== "undefined") {
    console.error("Firebase initialization error:", error);
    console.warn("App will continue with local mock data only. Check your Firebase configuration.");
  }
  // Don't initialize Firebase - app will use mock data
  app = null;
  db = null;
  auth = null;
}

// Initialize Analytics only in browser environment (SSR/build safe)
// Only initialize if app was successfully created
let analytics = null;
if (typeof window !== "undefined" && app) {
  try {
    isSupported()
      .then((supported) => {
        if (supported && app) {
          analytics = getAnalytics(app);
        }
      })
      .catch(() => {
        // Analytics not supported or failed to initialize - non-critical
        if (import.meta.env.DEV) {
          console.warn("Firebase Analytics not available");
        }
      });
  } catch (error) {
    // Analytics initialization failed - non-critical for app functionality
    if (import.meta.env.DEV) {
      console.warn("Firebase Analytics initialization error:", error);
    }
  }
}

export { db, app, analytics, auth };
