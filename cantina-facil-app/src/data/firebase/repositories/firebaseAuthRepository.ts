import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import type { AuthRepository, AuthUser } from "../../../domain/types.ts";
import { auth, db } from "../firebaseConfig.ts";

function toAuthUser(user: {
  uid: string;
  email: string | null;
  displayName: string | null;
}): AuthUser {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
  };
}

export const firebaseAuthRepository: AuthRepository = {
  async login(email: string, password: string): Promise<AuthUser> {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    return toAuthUser(credential.user);
  },

  async register({
    email,
    password,
    name,
  }: {
    email: string;
    password: string;
    name: string;
  }): Promise<AuthUser> {
    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim();
    const credential = await createUserWithEmailAndPassword(auth, cleanEmail, password);

    if (cleanName) {
      await updateProfile(credential.user, { displayName: cleanName });
    }

    await setDoc(doc(db, "usuarios", credential.user.uid), {
      nome: cleanName,
      email: cleanEmail,
      createdAt: serverTimestamp(),
    });

    await sendEmailVerification(credential.user);
    return toAuthUser(credential.user);
  },

  async sendPasswordReset(email: string): Promise<void> {
    await sendPasswordResetEmail(auth, String(email || "").trim());
  },

  async logout(): Promise<void> {
    await signOut(auth);
  },

  subscribeAuthState(callback: (user: AuthUser | null) => void): () => void {
    return onAuthStateChanged(auth, (user) => {
      callback(user ? toAuthUser(user) : null);
    });
  },

  getCurrentUser(): AuthUser | null {
    return auth.currentUser ? toAuthUser(auth.currentUser) : null;
  },
};
