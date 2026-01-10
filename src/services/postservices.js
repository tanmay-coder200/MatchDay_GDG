import { addDoc, collection, serverTimestamp, doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

export const savePost = async (data) => {
  if (!db) {
    throw new Error("Firebase Firestore is not initialized. Check your environment variables.");
  }
  await addDoc(collection(db, "posts"), {
    ...data,
    createdAt: serverTimestamp(),
  });
};

export const removePost = async (postId) => {
  if (!db) {
    throw new Error("Firebase Firestore is not initialized. Check your environment variables.");
  }
  await deleteDoc(doc(db, "posts", postId));
};
