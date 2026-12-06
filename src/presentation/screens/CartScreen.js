import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { formatCurrency } from "../../shared/utils/formatters";
import QuantityStepper from "../components/QuantityStepper";
import ScreenHeader from "../components/ScreenHeader";
import { useCart } from "../contexts/CartContext";
import { ROUTES } from "../navigation/routes";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

function ItemSeparator() {
  return <View style={styles.separator} />;
}

export default function CartScreen() {
  const navigation = useNavigation();
  const { items, addItem, decrease, clear, total } = useCart();

  const goToDetails = (produto) => {
    navigation.navigate(ROUTES.PRODUCT_DETAILS, { produto });
  };

  const renderItem = ({ item }) => {
    const unitPrice = Number(item.preco) || 0;
    const itemTotal = unitPrice * (item.qtd || 0);

    return (
      <View style={styles.itemRow}>
        <TouchableOpacity onPress={() => goToDetails(item)} style={styles.itemMain}>
          <Image source={{ uri: item.imagemUrl }} style={styles.itemImg} />
          <View style={{ flex: 1 }}>
            <Text numberOfLines={1} style={styles.itemName}>
              {item.nome}
            </Text>
            {!!item.descricao && (
              <Text numberOfLines={1} style={styles.itemDesc}>
                {item.descricao}
              </Text>
            )}
            <Text style={styles.itemPrice}>{formatCurrency(itemTotal)}</Text>
          </View>
        </TouchableOpacity>

        <QuantityStepper
          quantity={item.qtd}
          onDecrease={() => decrease(item.id)}
          onIncrease={() => addItem(item, 1)}
        />
      </View>
    );
  };

  const clearButton =
    items.length > 0 ? (
      <TouchableOpacity onPress={clear}>
        <Text style={styles.clearText}>Limpar</Text>
      </TouchableOpacity>
    ) : null;

  return (
    <View style={styles.container}>
      <ScreenHeader
        title="Carrinho"
        onBack={() => navigation.goBack()}
        rightElement={clearButton}
        showBorder={false}
      />

      <View style={styles.subHeader}>
        <Text style={styles.subHeaderText}>Itens no carrinho</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(it, idx) => `${String(it.id ?? it.nome)}#${idx}`}
        renderItem={renderItem}
        contentContainerStyle={{ paddingHorizontal: SPACING.lg, paddingBottom: 120 }}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Seu carrinho está vazio.</Text>
        }
        ItemSeparatorComponent={ItemSeparator}
      />

      <View style={styles.totalBar}>
        <View>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
        </View>

        <TouchableOpacity
          disabled={items.length === 0}
          onPress={() => navigation.navigate(ROUTES.PAYMENT)}
          style={[styles.ctaBtn, items.length === 0 && styles.disabledBtn]}
        >
          <Text style={styles.ctaText}>Continuar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  clearText: { color: COLORS.primary, fontWeight: "700" },
  subHeader: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.sm, paddingBottom: 6 },
  subHeaderText: { fontSize: FONT_SIZES.lg, fontWeight: "700" },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  itemMain: { flexDirection: "row", flex: 1 },
  itemImg: {
    width: 54,
    height: 54,
    borderRadius: RADII.md,
    marginRight: SPACING.md,
    backgroundColor: COLORS.borderLight,
  },
  itemName: { fontSize: FONT_SIZES.md, fontWeight: "700", color: COLORS.textPrimary },
  itemDesc: { fontSize: FONT_SIZES.xs, color: "#6b6b6b", marginTop: 2 },
  itemPrice: {
    fontSize: FONT_SIZES.sm,
    fontWeight: "700",
    color: COLORS.textPrimary,
    marginTop: SPACING.xs,
  },
  separator: { height: 1, backgroundColor: "#f0f0f0" },
  emptyText: { textAlign: "center", marginTop: 32, color: COLORS.textMuted },
  totalBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 72,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderLight,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: SPACING.md,
  },
  totalLabel: { fontSize: FONT_SIZES.xs, fontWeight: "700", color: COLORS.textMuted },
  totalValue: { fontSize: FONT_SIZES.xl, fontWeight: "800", color: COLORS.textPrimary },
  ctaBtn: {
    flexShrink: 0,
    paddingHorizontal: 22,
    height: 44,
    borderRadius: RADII.xl,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
  },
  disabledBtn: { opacity: 0.4 },
  ctaText: { color: "#fff", fontSize: FONT_SIZES.lg, fontWeight: "800" },
});
