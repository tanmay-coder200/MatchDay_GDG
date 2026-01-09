import { savePost } from "../services/postService";
import { auth } from "../firebase";

await savePost({
  title,
  description,
  sport,
  location: { lat, lng },
  radiusKm: 1,
  createdBy: auth.currentUser.uid,
  status: "open",
});
export default savePost;
