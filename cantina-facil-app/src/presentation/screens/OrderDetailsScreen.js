import React, { useMemo } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";
import { PAYMENT_METHOD_LABELS } from "../../domain/constants/orders";
import {
  formatCurrency,
  formatDate,
  formatOrderCode,
} from "../../shared/utils/formatters";
import ScreenHeader from "../components/ScreenHeader";
import StatusBadge from "../components/StatusBadge";
import { useCartActions } from "../contexts/CartContext";
import { useOrderDetails } from "../hooks/useOrderDetails";
import { ROUTES } from "../navigation/routes";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

export default function OrderDetailsScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { orderId } = route.params || {};

  const { order, loading, error } = useOrderDetails(orderId);
  const { addItem } = useCartActions();

  const paymentLabel = useMemo(
    () => PAYMENT_METHOD_LABELS[order?.paymentMethod] || "—",
    [order?.paymentMethod]
  );

  function handleReorder() {
    if (!order?.items?.length) return;
    order.items.forEach((it) => {
      addItem(
        {
          id: it.id,
          nome: it.nome,
          preco: it.preco,
          imagemUrl: it.imagemUrl || null,
          descricao: it.descricao || "",
          categoria: it.categoria || "",
        },
        Number(it.qtd || 1)
      );
    });
    Alert.alert(
      "Itens adicionados",
      "Os itens deste pedido foram adicionados ao carrinho."
    );
    navigation.navigate(ROUTES.CART);
  }

  const renderItem = ({ item }) => {
    const subtotal = (Number(item.preco) || 0) * (Number(item.qtd) || 0);
    return (
      <View style={styles.itemRow}>
        <Image source={{ uri: item.imagemUrl }} style={styles.itemImg} />
        <View style={{ flex: 1 }}>
          <Text style={styles.itemName} numberOfLines={1}>
            {item.nome}
          </Text>
          <Text style={styles.itemDesc}>
            {Number(item.qtd)} × {formatCurrency(item.preco)}
          </Text>
        </View>
        <Text style={styles.itemSubtotal}>{formatCurrency(subtotal)}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator color={COLORS.primary} />
        <Text style={styles.loadingText}>Carregando pedido…</Text>
      </View>
    );
  }

  if (!order) {
    return (
      <View style={[styles.container, styles.center, { padding: SPACING.lg }]}>
        <Text style={styles.notFoundText}>
          {error || "Pedido não encontrado ou removido."}
        </Text>
        <TouchableOpacity
          style={[styles.finalBtn, { marginTop: SPACING.lg, paddingHorizontal: 24 }]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.finalText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Detalhe do Pedido"
        onBack={() => navigation.goBack()}
      />

      <View style={styles.topCard}>
        <View style={styles.rowSpace}>
          <Text style={styles.orderId}>{formatOrderCode(order.id)}</Text>
          <StatusBadge status={order.status} />
        </View>
        <Text style={styles.subtle}>
          Data: <Text style={styles.strong}>{formatDate(order.createdAt)}</Text>
        </Text>
        <Text style={styles.subtle}>
          Pagamento: <Text style={styles.strong}>{paymentLabel}</Text>
        </Text>
      </View>

      <FlatList
        data={order.items || []}
        keyExtractor={(_, idx) => `${order.id}-${idx}`}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: SPACING.lg, paddingBottom: 120 }}
        ListHeaderComponent={<Text style={styles.sectionTitle}>Itens</Text>}
        ListFooterComponent={
          <View style={styles.totalBox}>
            <View style={styles.rowSpace}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatCurrency(order.total)}</Text>
            </View>
          </View>
        }
      />

      <View style={styles.footer}>
        <TouchableOpacity style={styles.finalBtn} onPress={handleReorder}>
          <Text style={styles.finalText}>Repetir pedido</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  center: { alignItems: "center", justifyContent: "center" },
  loadingText: { marginTop: SPACING.sm, color: COLORS.textMuted },
  notFoundText: { color: COLORS.textMuted, textAlign: "center" },
  topCard: {
    margin: SPACING.lg,
    borderRadius: RADII.xl,
    borderWidth: 1.4,
    borderColor: COLORS.primaryBorder,
    padding: 14,
    gap: 6,
  },
  rowSpace: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  orderId: { fontSize: FONT_SIZES.lg, fontWeight: "900", color: COLORS.textPrimary },
  subtle: { fontSize: FONT_SIZES.sm, color: COLORS.textMuted },
  strong: { fontWeight: "800", color: COLORS.textPrimary },
  sectionTitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: "700",
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    color: COLORS.textPrimary,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f3f3",
  },
  itemImg: {
    width: 52,
    height: 52,
    borderRadius: RADII.lg,
    backgroundColor: COLORS.borderLight,
  },
  itemName: { fontSize: FONT_SIZES.md, fontWeight: "800", color: COLORS.textPrimary },
  itemDesc: { fontSize: FONT_SIZES.xs, color: COLORS.textMuted, marginTop: 2 },
  itemSubtotal: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "800",
    color: COLORS.textPrimary,
  },
  totalBox: {
    marginTop: SPACING.md,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
  },
  totalLabel: { fontSize: FONT_SIZES.md, fontWeight: "900", color: COLORS.textPrimary },
  totalValue: { fontSize: FONT_SIZES.xl, fontWeight: "900", color: COLORS.textPrimary },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: SPACING.lg,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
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
