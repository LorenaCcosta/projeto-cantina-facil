import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { authRepository, userRepository } from "../../data/container";
import { getFirstName } from "../../shared/utils/formatters";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profileName, setProfileName] = useState("");
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    let active = true;

    const unsubscribe = authRepository.subscribeAuthState(async (firebaseUser) => {
      if (!active) return;

      setUser(firebaseUser || null);
      setAuthReady(true);

      if (!firebaseUser) {
        setProfileName("");
        setLoadingProfile(false);
        return;
      }

      setLoadingProfile(true);
      const fallbackName = firebaseUser.displayName || firebaseUser.email || "";

      try {
        const profile = await userRepository.getUserProfile(firebaseUser.uid);
        if (!active) return;
        setProfileName(profile?.nome || fallbackName);
      } catch {
        if (!active) return;
        setProfileName(fallbackName);
      } finally {
        if (active) setLoadingProfile(false);
      }
    });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const logout = useCallback(async () => {
    await authRepository.logout();
  }, []);

  const firstName = useMemo(() => getFirstName(profileName), [profileName]);

  const value = useMemo(
    () => ({
      user,
      uid: user?.uid || null,
      profileName,
      firstName,
      loadingProfile,
      authReady,
      logout,
    }),
    [user, profileName, firstName, loadingProfile, authReady, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }
  return ctx;
}
