import { addDoc, collection, serverTimestamp, doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

export const savePost = async (data) => {
  await addDoc(collection(db, "posts"), {
    ...data,
    createdAt: serverTimestamp(),
  });
};

export const removePost = async (postId) => {
  await deleteDoc(doc(db, "posts", postId));
};
