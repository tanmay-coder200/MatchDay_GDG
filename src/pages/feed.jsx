import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));

onSnapshot(q, (snapshot) => {
  const posts = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
  console.log(posts);
});
export default function Feed() {
  return <div>Feed Page</div>;
}
