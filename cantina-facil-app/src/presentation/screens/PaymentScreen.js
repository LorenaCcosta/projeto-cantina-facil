import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { PAYMENT_METHODS } from "../../domain/constants/orders";
import ScreenHeader from "../components/ScreenHeader";
import { useCheckout } from "../hooks/useCheckout";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

function Radio({ selected }) {
  return (
    <Ionicons
      name={selected ? "radio-button-on" : "radio-button-off"}
      size={22}
      color={selected ? COLORS.primary : "#bbb"}
    />
  );
}

export default function PaymentScreen() {
  const navigation = useNavigation();
  const { selectedMethod, setSelectedMethod, submitting, finalizeOrder } =
    useCheckout();

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Pagamento"
        onBack={() => navigation.goBack()}
        showBorder={false}
      />

      <ScrollView contentContainerStyle={{ padding: SPACING.lg, paddingBottom: 120 }}>
        <Text style={styles.sectionTitle}>Método de pagamento</Text>

        {PAYMENT_METHODS.map((method) => {
          const isSelected = selectedMethod === method.id;

          if (method.isWallet) {
            return (
              <TouchableOpacity
                key={method.id}
                activeOpacity={0.8}
                onPress={() => setSelectedMethod(method.id)}
                style={[styles.box, isSelected && styles.boxSelected]}
              >
                <View style={styles.boxLeft}>
                  <View style={styles.iconWrap}>
                    <Ionicons name={method.icon} size={20} color={COLORS.textPrimary} />
                  </View>
                  <View>
                    <Text style={styles.boxTitle}>{method.label}</Text>
                    <Text style={styles.boxSubtitle}>R$ 68,00</Text>
                  </View>
                </View>
                <Radio selected={isSelected} />
              </TouchableOpacity>
            );
          }

          return (
            <TouchableOpacity
              key={method.id}
              style={[styles.optRow, isSelected && styles.boxSelected]}
              onPress={() => setSelectedMethod(method.id)}
              activeOpacity={0.8}
            >
              <View style={styles.rowLeft}>
                {method.isPix ? (
                  <View style={styles.pixBadge} />
                ) : (
                  <Ionicons name={method.icon} size={18} color={COLORS.textPrimary} />
                )}
                <Text style={styles.rowText}>{method.label}</Text>
              </View>
              <Radio selected={isSelected} />
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.finalBtn, submitting && { opacity: 0.6 }]}
          onPress={finalizeOrder}
          disabled={submitting}
        >
          <Text style={styles.finalText}>
            {submitting ? "Finalizando..." : "Finalizar"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: "600",
    marginBottom: 10,
  },
  box: {
    height: 72,
    borderRadius: RADII.lg,
    borderWidth: 1.4,
    borderColor: COLORS.primaryBorder,
    paddingHorizontal: SPACING.md,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.md,
  },
  boxSelected: { borderColor: COLORS.primary },
  boxLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: RADII.md,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surfaceWarm,
  },
  boxTitle: { fontSize: FONT_SIZES.md, fontWeight: "700", color: COLORS.textPrimary },
  boxSubtitle: { fontSize: FONT_SIZES.md, color: COLORS.textPrimary, marginTop: 2 },
  optRow: {
    height: 56,
    borderWidth: 1.4,
    borderColor: COLORS.primaryBorder,
    borderRadius: RADII.lg,
    paddingHorizontal: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: SPACING.md,
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  rowText: { fontSize: FONT_SIZES.md, fontWeight: "600", color: COLORS.textPrimary },
  pixBadge: {
    width: 22,
    height: 22,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.pix,
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: SPACING.lg,
    backgroundColor: COLORS.background,
  },
  finalBtn: {
    height: 48,
    borderRadius: RADII.xl,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
  },
  finalText: { color: "#fff", fontSize: FONT_SIZES.lg, fontWeight: "800" },
});
