// src/screens/ProfileScreen.js
import React, { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useRoute } from "@react-navigation/native";

import { auth, db } from "../../firebase/firebaseConfig"; // ajuste o caminho se necessário
import { doc, getDoc } from "firebase/firestore";

const ORANGE = "#FF8C00";
const BORDER = "#F5A960";

function firstNameOf(str = "") {
  const t = String(str).trim();
  if (!t) return "";
  return t.split(/\s+/)[0];
}

export default function ProfileScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  // base vinda da navegação ou do auth
  const baseDisplay = useMemo(() => {
    return (
      route?.params?.displayName ||
      auth.currentUser?.displayName ||
      auth.currentUser?.email ||
      "Usuário"
    );
  }, [route?.params?.displayName, auth.currentUser?.displayName, auth.currentUser?.email]);

  const [displayName, setDisplayName] = useState(firstNameOf(baseDisplay));
  const [loadingName, setLoadingName] = useState(true);

  // carrega do Firestore: /usuarios/{uid} -> campo "nome"
  useEffect(() => {
    let isMounted = true;

    async function carregarNome() {
      try {
        const user = auth.currentUser;
        if (!user) {
          if (isMounted) setLoadingName(false);
          return;
        }
        const ref = doc(db, "usuarios", user.uid);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          const nome = snap.data()?.nome || baseDisplay;
          if (isMounted) setDisplayName(firstNameOf(nome) || firstNameOf(baseDisplay));
        } else {
          if (isMounted) setDisplayName(firstNameOf(baseDisplay));
        }
      } catch (e) {
        // mantém silencioso para não travar a tela
        if (isMounted) setDisplayName(firstNameOf(baseDisplay));
      } finally {
        if (isMounted) setLoadingName(false);
      }
    }

    carregarNome();
    return () => {
      isMounted = false;
    };
  }, [baseDisplay]);

  function signOut() {
    // Se usar contexto/AsyncStorage, limpe aqui também
    navigation.reset({ index: 0, routes: [{ name: "Login" }] });
  }

  return (
    <View style={s.container}>
      {/* Header simples */}
      

      <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
        {/* Card do usuário */}
        <View style={s.userCard}>
          <View style={s.avatarWrap}>
            <Ionicons name="person" size={36} color="#111" />
          </View>

          <View style={{ flex: 1, minHeight: 24, justifyContent: "center" }}>
            {loadingName ? (
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                <ActivityIndicator size="small" color={ORANGE} />
                <Text style={s.name}>Carregando…</Text>
              </View>
            ) : (
              <>
                <Text style={s.name}>{displayName || "Usuário"}</Text>
                <Text style={s.subtle}>Perfil</Text>
              </>
            )}
          </View>
        </View>

        {/* Opções (sem interação) */}
        <Text style={s.sectionTitle}>Minha conta</Text>
        <View style={s.optionRow}>
          <View style={s.rowLeft}>
            <Ionicons name="document-text-outline" size={18} color="#111" />
            <Text style={s.rowText}>Meus dados</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#bbb" />
        </View>

        <View style={s.optionRow}>
          <View style={s.rowLeft}>
            <Ionicons name="location-outline" size={18} color="#111" />
            <Text style={s.rowText}>Endereços</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#bbb" />
        </View>

        <View style={s.optionRow}>
          <View style={s.rowLeft}>
            <Ionicons name="card-outline" size={18} color="#111" />
            <Text style={s.rowText}>Formas de pagamento</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#bbb" />
        </View>

        <Text style={[s.sectionTitle, { marginTop: 16 }]}>Preferências</Text>
        <View style={s.optionRow}>
          <View style={s.rowLeft}>
            <Ionicons name="notifications-outline" size={18} color="#111" />
            <Text style={s.rowText}>Notificações</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#bbb" />
        </View>

        <View style={s.optionRow}>
          <View style={s.rowLeft}>
            <Ionicons name="shield-checkmark-outline" size={18} color="#111" />
            <Text style={s.rowText}>Privacidade</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color="#bbb" />
        </View>

        {/* Sair */}
        <View style={{ marginTop: 24 }}>
          <TouchableOpacity style={s.logoutBtn} onPress={signOut}>
            <Text style={s.logoutText}>Sair</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  userCard: {
    minHeight: 90,
    borderRadius: 12,
    borderWidth: 1.4,
    borderColor: BORDER,
    paddingHorizontal: 14,
    alignItems: "center",
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  avatarWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#F1F1F1",
    alignItems: "center",
    justifyContent: "center",
  },
  name: { fontSize: 18, fontWeight: "900", color: "#111" },
  subtle: { fontSize: 12, color: "#666" },

  sectionTitle: { fontSize: 14, fontWeight: "700", marginVertical: 12, color: "#111" },

  optionRow: {
    height: 56,
    borderWidth: 1.4,
    borderColor: BORDER,
    borderRadius: 10,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  rowText: { fontSize: 14, fontWeight: "600", color: "#111" },

  logoutBtn: {
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: ORANGE,
  },
  logoutText: { color: "#fff", fontSize: 16, fontWeight: "800" },
});
