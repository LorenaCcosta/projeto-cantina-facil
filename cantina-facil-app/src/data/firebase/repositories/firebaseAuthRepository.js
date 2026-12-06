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
import { auth, db } from "../firebaseConfig";

export const firebaseAuthRepository = {
  async login(email, password) {
    const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
    return credential.user;
  },

  async register({ email, password, name }) {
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
    return credential.user;
  },

  async sendPasswordReset(email) {
    await sendPasswordResetEmail(auth, String(email || "").trim());
  },

  async logout() {
    await signOut(auth);
  },

  subscribeAuthState(callback) {
    return onAuthStateChanged(auth, callback);
  },

  getCurrentUser() {
    return auth.currentUser;
  },
};
