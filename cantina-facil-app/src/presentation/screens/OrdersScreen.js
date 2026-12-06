import React from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { ORDER_FILTER_OPTIONS } from "../../domain/constants/orders";
import {
  formatCurrency,
  formatDate,
  formatOrderCode,
} from "../../shared/utils/formatters";
import StatusBadge from "../components/StatusBadge";
import { useOrders } from "../hooks/useOrders";
import { ROUTES } from "../navigation/routes";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

export default function OrdersScreen() {
  const navigation = useNavigation();
  const { uid, authReady, filteredOrders, status, setStatus, loading, error } =
    useOrders();

  if (!authReady || loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Carregando…</Text>
      </View>
    );
  }

  const renderOrder = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.orderId}>{formatOrderCode(item.id)}</Text>
        <StatusBadge status={item.status} />
      </View>

      <View style={{ gap: 6, marginTop: 6 }}>
        <Text style={styles.subtle}>
          Data: <Text style={styles.strong}>{formatDate(item.createdAt)}</Text>
        </Text>
        <Text style={styles.subtle}>
          Total: <Text style={styles.strong}>{formatCurrency(item.total)}</Text>
        </Text>
      </View>

      {!!item.items?.length && (
        <View style={{ marginTop: 10 }}>
          {item.items.slice(0, 3).map((it, idx) => (
            <Text key={idx} style={styles.itemLine}>
              {it.qtd}× {it.nome}
            </Text>
          ))}
          {item.items.length > 3 && (
            <Text style={styles.more}>+ {item.items.length - 3} itens</Text>
          )}
        </View>
      )}

      <View style={styles.cardFooter}>
        <TouchableOpacity
          style={styles.actionBtn}
          activeOpacity={0.9}
          onPress={() =>
            navigation.navigate(ROUTES.ORDER_DETAILS, { orderId: item.id })
          }
        >
          <Ionicons name="document-text-outline" size={16} color={COLORS.textPrimary} />
          <Text style={styles.actionText}>Detalhes</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, { opacity: 0.6 }]}
          activeOpacity={0.9}
        >
          <Ionicons name="refresh-outline" size={16} color={COLORS.textPrimary} />
          <Text style={styles.actionText}>Repetir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.tabs}>
        {ORDER_FILTER_OPTIONS.map((opt) => {
          const active = status === opt.key;
          return (
            <TouchableOpacity
              key={opt.key}
              onPress={() => setStatus(opt.key)}
              style={[styles.tab, active && styles.tabActive]}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <FlatList
        data={filteredOrders}
        keyExtractor={(o) => o.id}
        renderItem={renderOrder}
        contentContainerStyle={{ padding: SPACING.lg, paddingBottom: 32 }}
        ListEmptyComponent={
          <Text style={styles.empty}>
            {error
              ? error
              : uid
                ? "Nenhum pedido encontrado."
                : "Faça login para ver seus pedidos."}
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background,
  },
  loadingText: { marginTop: SPACING.sm, color: COLORS.textMuted },
  tabs: {
    flexDirection: "row",
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 10,
    marginTop: SPACING.xl,
  },
  tab: {
    height: 34,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.pill,
    borderWidth: 1.2,
    borderColor: COLORS.primaryBorder,
    alignItems: "center",
    justifyContent: "center",
  },
  tabActive: { backgroundColor: COLORS.primarySoftBg, borderColor: COLORS.primary },
  tabText: { fontSize: FONT_SIZES.xs, fontWeight: "700", color: "#333" },
  tabTextActive: { color: COLORS.textPrimary },
  card: {
    borderWidth: 1.4,
    borderColor: COLORS.primaryBorder,
    borderRadius: RADII.xl,
    padding: 14,
    marginBottom: SPACING.md,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderId: { fontSize: FONT_SIZES.md, fontWeight: "900", color: COLORS.textPrimary },
  subtle: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted },
  strong: { fontWeight: "800", color: COLORS.textPrimary },
  itemLine: { fontSize: FONT_SIZES.sm, color: "#333" },
  more: { fontSize: FONT_SIZES.xs, color: "#777", marginTop: SPACING.xs },
  cardFooter: { marginTop: SPACING.md, flexDirection: "row", gap: 10 },
  actionBtn: {
    height: 40,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.lg,
    borderWidth: 1.2,
    borderColor: COLORS.primaryBorder,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 6,
  },
  actionText: { fontWeight: "800", color: COLORS.textPrimary },
  empty: { textAlign: "center", color: COLORS.textMuted, marginTop: SPACING.xxl },
});
