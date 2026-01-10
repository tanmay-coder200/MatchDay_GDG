import { createContext, useState, useEffect } from 'react';
import { signInAnonymously, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../firebase";
import { saveUser, getUser, updateUserInFirestore } from "../services/userservices";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Initialize Auth State Listener
  useEffect(() => {
    // If auth is not initialized (e.g. missing config), stop loading
    if (!auth) {
      console.warn("Firebase Auth not initialized. Using local state only.");
      const storedUser = localStorage.getItem('matchdayUser');
      if (storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          setIsLoggedIn(true);
        } catch (e) {
          localStorage.removeItem('matchdayUser');
        }
      }
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setLoading(true);
      if (currentUser) {
        try {
          // User is signed in, fetch their profile from Firestore
          const userProfile = await getUser(currentUser.uid);

          if (userProfile) {
            setUser({ ...userProfile, uid: currentUser.uid });
            setIsLoggedIn(true);
            // Sync with local storage for offline support/faster load
            localStorage.setItem('matchdayUser', JSON.stringify({ ...userProfile, uid: currentUser.uid }));
          } else {
            // User exists in Auth but not in Firestore (rare edge case or new anon user)
            // Ideally, we wait for registration, but for now just clear local state
            console.log("User authenticated but no profile found in Firestore yet.");
          }
        } catch (error) {
          console.error("Error fetching user profile:", error);
          setAuthError("Failed to load user profile");
        }
      } else {
        // User is signed out
        setUser(null);
        setIsLoggedIn(false);
        localStorage.removeItem('matchdayUser');
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginUser = async (userData) => {
    setAuthError(null);
    try {
      if (!auth) {
        // Fallback for missing Firebase config
        setUser(userData);
        setIsLoggedIn(true);
        localStorage.setItem('matchdayUser', JSON.stringify(userData));
        return;
      }

      // Check if already signed in anonymously
      let currentUser = auth.currentUser;

      if (!currentUser) {
        // Sign in anonymously
        const userCredential = await signInAnonymously(auth);
        currentUser = userCredential.user;
      }

      // Prepare user data with UID
      const completeUserData = {
        ...userData,
        uid: currentUser.uid,
        lastLogin: new Date().toISOString()
      };

      // Save to Firestore
      await saveUser(currentUser.uid, completeUserData);

      // Update local state (listener will also pick this up, but this is immediate)
      setUser(completeUserData);
      setIsLoggedIn(true);
      localStorage.setItem('matchdayUser', JSON.stringify(completeUserData));

    } catch (error) {
      console.error("Error logging in/creating user:", error);

      let errorMessage = error.message;
      if (error.code === 'auth/admin-restricted-operation') {
        errorMessage = "Anonymous Authentication is disabled in Firebase Console. Please enable it in Authentication > Sign-in method.";
        console.error("🚨 ACTION REQUIRED: " + errorMessage);
      }

      setAuthError(errorMessage);
      throw error; // Re-throw so UI can handle it
    }
  };

  const logoutUser = async () => {
    try {
      if (auth) {
        await signOut(auth);
      }
      setUser(null);
      setIsLoggedIn(false);
      localStorage.removeItem('matchdayUser');
    } catch (error) {
      console.error("Error signing out:", error);
      setAuthError("Failed to sign out");
    }
  };

  const updateUser = async (updatedData) => {
    if (!user || !user.uid) return;

    try {
      // Update in Firestore
      if (auth) {
        await updateUserInFirestore(user.uid, updatedData);
      }

      // Update local state
      const updated = { ...user, ...updatedData };
      setUser(updated);
      localStorage.setItem('matchdayUser', JSON.stringify(updated));
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        isLoggedIn,
        loginUser,
        logoutUser,
        updateUser,
        loading,
        authError
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
