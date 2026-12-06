import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, FONT_SIZES, RADII } from "../theme/tokens";

export default function QuantityStepper({
  quantity,
  onDecrease,
  onIncrease,
  variant = "compact",
}) {
  if (variant === "large") {
    return (
      <View style={styles.largeContainer}>
        <TouchableOpacity
          onPress={onDecrease}
          style={styles.largeBtn}
          accessibilityLabel="Diminuir quantidade"
        >
          <Ionicons name="remove" size={20} color="#333" />
        </TouchableOpacity>
        <Text style={styles.largeQty}>{quantity}</Text>
        <TouchableOpacity
          onPress={onIncrease}
          style={styles.largeBtn}
          accessibilityLabel="Aumentar quantidade"
        >
          <Ionicons name="add" size={20} color="#333" />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.compactContainer}>
      <TouchableOpacity
        onPress={onDecrease}
        style={styles.compactBtn}
        accessibilityLabel="Diminuir quantidade"
      >
        <Text style={styles.compactSign}>−</Text>
      </TouchableOpacity>
      <Text style={styles.compactQty}>{quantity}</Text>
      <TouchableOpacity
        onPress={onIncrease}
        style={styles.compactBtn}
        accessibilityLabel="Aumentar quantidade"
      >
        <Text style={styles.compactSign}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  compactContainer: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 10,
    marginLeft: 12,
  },
  compactBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.surfaceMuted,
  },
  compactSign: {
    fontSize: FONT_SIZES.xl,
    fontWeight: "700",
    color: "#333",
  },
  compactQty: {
    minWidth: 18,
    textAlign: "center",
    fontSize: FONT_SIZES.md,
    fontWeight: "700",
  },
  largeContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surfaceSubtle,
    borderRadius: RADII.lg,
    paddingHorizontal: 8,
    height: 50,
  },
  largeBtn: {
    padding: 10,
  },
  largeQty: {
    fontSize: FONT_SIZES.xl,
    fontWeight: "700",
    marginHorizontal: 6,
  },
});
