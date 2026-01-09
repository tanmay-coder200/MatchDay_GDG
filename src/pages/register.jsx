import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { saveUser } from "../services/userService";

const register = async () => {
  const res = await createUserWithEmailAndPassword(auth, email, password);

  await saveUser(res.user.uid, {
    name,
    email,
    role: "player",
    sports: ["football"],
    location: { lat, lng },
  });
};
export default register;
