import { doc, setDoc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

/**
 * Save a new user to Firestore
 * @param {string} uid - Firebase Auth User ID
 * @param {Object} data - User profile data
 */
export const saveUser = async (uid, data) => {
  try {
    const userRef = doc(db, "users", uid);
    await setDoc(userRef, {
      ...data,
      uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      role: data.role || "player", // Default role
    });
    return true;
  } catch (error) {
    console.error("Error saving user to Firestore:", error);
    throw error;
  }
};

/**
 * Get user profile from Firestore
 * @param {string} uid - Firebase Auth User ID
 * @returns {Promise<Object|null>} User data or null if not found
 */
export const getUser = async (uid) => {
  try {
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      return { id: userSnap.id, ...userSnap.data() };
    } else {
      console.warn("User document not found for UID:", uid);
      return null;
    }
  } catch (error) {
    console.error("Error fetching user from Firestore:", error);
    throw error;
  }
};

/**
 * Update existing user in Firestore
 * @param {string} uid - Firebase Auth User ID
 * @param {Object} data - Data to update
 */
export const updateUserInFirestore = async (uid, data) => {
  try {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, {
      ...data,
      updatedAt: serverTimestamp(),
    });
    return true;
  } catch (error) {
    console.error("Error updating user in Firestore:", error);
    throw error;
  }
};
