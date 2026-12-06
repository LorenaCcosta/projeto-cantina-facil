import React, { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { formatCurrency } from "../../shared/utils/formatters";
import BackButton from "../components/BackButton";
import QuantityStepper from "../components/QuantityStepper";
import { useCartActions } from "../contexts/CartContext";
import { COLORS, FONT_SIZES, RADII, SPACING } from "../theme/tokens";

export default function ProductDetailsScreen({ route, navigation }) {
  const { produto } = route.params;
  const { addItem } = useCartActions();
  const [quantity, setQuantity] = useState(1);

  const unitPrice = Number(produto?.preco) || 0;
  const subtotal = unitPrice * quantity;

  function increaseQty() {
    setQuantity((q) => Math.min(99, q + 1));
  }

  function decreaseQty() {
    setQuantity((q) => Math.max(1, q - 1));
  }

  function handleAddToCart() {
    addItem(produto, quantity);
    setQuantity(1);
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: produto.imagemUrl }} style={styles.img} />

      <BackButton
        onPress={() => navigation.goBack()}
        style={styles.backBtn}
        size={24}
      />

      <ScrollView style={styles.body}>
        <Text style={styles.name}>{produto.nome}</Text>

        <Text style={styles.label}>Descrição:</Text>
        <Text style={styles.description}>{produto.descricao}</Text>

        <Text style={styles.price}>{formatCurrency(unitPrice)}</Text>

        <View style={styles.actionContainer}>
          <QuantityStepper
            quantity={quantity}
            onDecrease={decreaseQty}
            onIncrease={increaseQty}
            variant="large"
          />

          <TouchableOpacity style={styles.addBtn} onPress={handleAddToCart}>
            <Text style={styles.addBtnText}>
              Adicionar ({formatCurrency(subtotal)})
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  img: { width: "100%", height: 200, backgroundColor: COLORS.borderLight },
  backBtn: {
    position: "absolute",
    top: 20,
    left: 16,
    backgroundColor: COLORS.background,
    borderRadius: 20,
    padding: 6,
  },
  body: { flex: 1, padding: SPACING.lg },
  name: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: "bold",
    marginBottom: SPACING.md,
    color: COLORS.textPrimary,
  },
  label: {
    fontSize: FONT_SIZES.md,
    fontWeight: "600",
    marginTop: SPACING.sm,
    color: COLORS.textPrimary,
  },
  description: {
    fontSize: FONT_SIZES.md,
    color: "#555",
    marginTop: SPACING.xs,
  },
  price: {
    marginTop: SPACING.lg,
    fontSize: FONT_SIZES.xl,
    fontWeight: "bold",
    color: COLORS.textPrimary,
  },
  actionContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.xl,
    gap: SPACING.sm,
  },
  addBtn: {
    flex: 1,
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: RADII.lg,
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnText: {
    fontWeight: "800",
    color: "#fff",
    fontSize: FONT_SIZES.lg,
  },
});
