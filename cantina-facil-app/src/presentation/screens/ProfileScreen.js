import React from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useAuth } from "../contexts/AuthContext";
import { useCartActions } from "../contexts/CartContext";
import { ROUTES } from "../navigation/routes";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

const ACCOUNT_OPTIONS = [
  { icon: "document-text-outline", label: "Meus dados" },
  { icon: "location-outline", label: "Endereços" },
  { icon: "card-outline", label: "Formas de pagamento" },
];

const PREFERENCE_OPTIONS = [
  { icon: "notifications-outline", label: "Notificações" },
  { icon: "shield-checkmark-outline", label: "Privacidade" },
];

function ProfileOptionRow({ icon, label }) {
  return (
    <View style={styles.optionRow}>
      <View style={styles.rowLeft}>
        <Ionicons name={icon} size={18} color={COLORS.textPrimary} />
        <Text style={styles.rowText}>{label}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#bbb" />
    </View>
  );
}

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { firstName, loadingProfile, logout } = useAuth();
  const { clear } = useCartActions();

  async function handleLogout() {
    try {
      await logout();
      clear();
      navigation.reset({ index: 0, routes: [{ name: ROUTES.LOGIN }] });
    } catch {
      Alert.alert("Erro", "Não foi possível encerrar a sessão.");
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ padding: SPACING.lg, paddingBottom: 120 }}>
        <View style={styles.userCard}>
          <View style={styles.avatarWrap}>
            <Ionicons name="person" size={36} color={COLORS.textPrimary} />
          </View>

          <View style={styles.userInfo}>
            {loadingProfile ? (
              <View style={styles.loadingRow}>
                <ActivityIndicator size="small" color={COLORS.primary} />
                <Text style={styles.name}>Carregando…</Text>
              </View>
            ) : (
              <>
                <Text style={styles.name}>{firstName || "Usuário"}</Text>
                <Text style={styles.subtle}>Perfil</Text>
              </>
            )}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Minha conta</Text>
        {ACCOUNT_OPTIONS.map((opt) => (
          <ProfileOptionRow key={opt.label} icon={opt.icon} label={opt.label} />
        ))}

        <Text style={[styles.sectionTitle, { marginTop: SPACING.lg }]}>
          Preferências
        </Text>
        {PREFERENCE_OPTIONS.map((opt) => (
          <ProfileOptionRow key={opt.label} icon={opt.icon} label={opt.label} />
        ))}

        <View style={{ marginTop: SPACING.xxl }}>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Sair</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  userCard: {
    minHeight: 90,
    borderRadius: RADII.xl,
    borderWidth: 1.4,
    borderColor: COLORS.primaryBorder,
    paddingHorizontal: 14,
    alignItems: "center",
    flexDirection: "row",
    gap: SPACING.md,
    marginTop: SPACING.xl,
  },
  avatarWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.surfaceSubtle,
    alignItems: "center",
    justifyContent: "center",
  },
  userInfo: { flex: 1, minHeight: 24, justifyContent: "center" },
  loadingRow: { flexDirection: "row", alignItems: "center", gap: SPACING.sm },
  name: { fontSize: FONT_SIZES.xl, fontWeight: "900", color: COLORS.textPrimary },
  subtle: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: "700",
    marginVertical: SPACING.md,
    color: COLORS.textPrimary,
  },
  optionRow: {
    height: 56,
    borderWidth: 1.4,
    borderColor: COLORS.primaryBorder,
    borderRadius: RADII.lg,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  rowText: { fontSize: FONT_SIZES.md, fontWeight: "600", color: COLORS.textPrimary },
  logoutBtn: {
    height: 48,
    borderRadius: RADII.xl,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
  },
  logoutText: { color: "#fff", fontSize: FONT_SIZES.lg, fontWeight: "800" },
});
