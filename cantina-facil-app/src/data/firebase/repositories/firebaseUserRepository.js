import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebaseConfig";

export const firebaseUserRepository = {
  async getUserProfile(uid) {
    if (!uid) return null;
    const snap = await getDoc(doc(db, "usuarios", uid));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() };
  },
};
