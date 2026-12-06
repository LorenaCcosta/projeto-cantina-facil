import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import ScreenHeader from "../components/ScreenHeader";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

const TOPUP_OPTIONS = [
  { label: "Pix (instantâneo)", isPix: true },
  { label: "Cartão de crédito", icon: "card-outline" },
  { label: "Dinheiro (ponto físico)", icon: "cash-outline" },
];

const QUICK_VALUES = ["R$ 10", "R$ 20", "R$ 30", "R$ 50", "R$ 100", "Outro"];

export default function WalletScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <ScreenHeader title="Carteira" onBack={() => navigation.goBack()} />

      <ScrollView contentContainerStyle={{ padding: SPACING.lg, paddingBottom: 120 }}>
        <View style={styles.balanceCard}>
          <View style={styles.balanceTopRow}>
            <View style={styles.balanceIcon}>
              <Ionicons name="wallet-outline" size={18} color={COLORS.textPrimary} />
            </View>
            <Text style={styles.balanceLabel}>Saldo disponível</Text>
          </View>
          <Text style={styles.balanceValue}>R$ 68,00</Text>
        </View>

        <Text style={styles.sectionTitle}>Adicionar saldo</Text>

        {TOPUP_OPTIONS.map((opt) => (
          <TouchableOpacity key={opt.label} style={styles.optionRow} activeOpacity={0.9}>
            <View style={styles.rowLeft}>
              {opt.isPix ? (
                <View style={styles.pixBadge} />
              ) : (
                <Ionicons name={opt.icon} size={18} color={COLORS.textPrimary} />
              )}
              <Text style={styles.rowText}>{opt.label}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#bbb" />
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: SPACING.lg }]}>
          Valores rápidos
        </Text>
        <View style={styles.quickGrid}>
          {QUICK_VALUES.map((value) => (
            <TouchableOpacity key={value} style={styles.quickItem} activeOpacity={0.9}>
              <Text style={styles.quickText}>{value}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { marginTop: SPACING.lg }]}>
          Movimentações
        </Text>
        <View style={styles.historyRow}>
          <View style={styles.historyLeft}>
            <View style={styles.historyDot} />
            <Text style={styles.historyTitle}>Carga via Pix</Text>
          </View>
          <Text style={styles.historyValue}>+ R$ 20,00</Text>
        </View>
        <View style={styles.historyRow}>
          <View style={styles.historyLeft}>
            <View style={[styles.historyDot, { backgroundColor: "#FFCAB0" }]} />
            <Text style={styles.historyTitle}>Pagamento pedido #1243</Text>
          </View>
          <Text style={[styles.historyValue, { color: "#C03" }]}>− R$ 15,00</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  balanceCard: {
    height: 92,
    borderRadius: RADII.xl,
    borderWidth: 1.4,
    borderColor: COLORS.primaryBorder,
    padding: 14,
    justifyContent: "space-between",
  },
  balanceTopRow: { flexDirection: "row", alignItems: "center", gap: SPACING.sm },
  balanceIcon: {
    width: 30,
    height: 30,
    borderRadius: RADII.md,
    backgroundColor: COLORS.surfaceWarm,
    alignItems: "center",
    justifyContent: "center",
  },
  balanceLabel: { fontSize: FONT_SIZES.md, fontWeight: "700", color: COLORS.textPrimary },
  balanceValue: { fontSize: 24, fontWeight: "900", color: COLORS.textPrimary },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: "700",
    marginVertical: 10,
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
  pixBadge: {
    width: 22,
    height: 22,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.pix,
  },
  quickGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  quickItem: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADII.lg,
    borderWidth: 1.4,
    borderColor: COLORS.primaryBorder,
  },
  quickText: { fontWeight: "800", color: COLORS.textPrimary },
  historyRow: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#f4f4f4",
  },
  historyLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  historyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#B5F3D6",
  },
  historyTitle: { fontSize: FONT_SIZES.md, fontWeight: "600", color: COLORS.textPrimary },
  historyValue: { fontSize: FONT_SIZES.md, fontWeight: "800", color: "#0A0" },
});
