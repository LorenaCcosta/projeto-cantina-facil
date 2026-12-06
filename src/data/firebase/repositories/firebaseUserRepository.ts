import { doc, getDoc } from "firebase/firestore";
import type { UserProfile, UserRepository } from "../../../domain/types.ts";
import { db } from "../firebaseConfig.ts";

export const firebaseUserRepository: UserRepository = {
  async getUserProfile(uid: string): Promise<UserProfile | null> {
    if (!uid) return null;
    const snap = await getDoc(doc(db, "usuarios", uid));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() };
  },
};
